import { router, usePage } from '@inertiajs/react';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useAudio } from '@/features/audio/AudioContext';
import { SharedInertiaProps } from '@/hooks/useLocale';
import {
    DESTINATION_PATHS,
    DEVA_BILINGUAL_COPY,
    DEVA_INTENT_RULES,
    DEVA_TOUR_STEPS,
} from '../data/devaMessages';
import {
    DevaIntentRule,
    DevaMessageEntry,
    DevaQuickAction,
    DevaState,
    PortfolioDestination,
} from '../types/deva';

const MINIMIZED_KEY = 'halodaffa_deva_minimized';
const DISABLED_KEY = 'halodaffa_deva_disabled';
const INTRO_SEEN_KEY = 'halodaffa_intro_seen';
const TIP_DISMISSED_KEY = 'halodaffa_deva_tip_dismissed';
const SEEN_ROUTES_KEY = 'halodaffa_deva_seen_routes';

export interface TerminalDevaResult {
    outputLines: string[];
    navigatedTo?: string;
}

export function matchDevaIntent(rawInput: string): DevaIntentRule | undefined {
    const normalized = rawInput.trim().toLowerCase();
    if (!normalized) return undefined;
    return DEVA_INTENT_RULES.find((rule) =>
        rule.keywords.some((kw) => {
            const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            return (
                new RegExp(`(?:^|\\s|[?!.,])${escaped}(?:$|\\s|[?!.,])`, 'i').test(normalized) ||
                (kw.length >= 4 && normalized.includes(kw))
            );
        })
    );
}

export function resolveRouteKey(pathname: string): PortfolioDestination | 'projectDetail' {
    if (pathname === '/') return 'home';
    if (pathname.startsWith('/projects/')) return 'projectDetail';
    if (pathname.startsWith('/projects')) return 'projects';
    if (pathname.startsWith('/about')) return 'about';
    if (pathname.startsWith('/skills')) return 'skills';
    if (pathname.startsWith('/certificates')) return 'certificates';
    if (pathname.startsWith('/experience')) return 'experience';
    if (pathname.startsWith('/workspace')) return 'workspace';
    if (pathname.startsWith('/games')) return 'games';
    if (pathname.startsWith('/contact')) return 'contact';
    if (pathname.startsWith('/terminal')) return 'terminal';
    return 'home';
}

interface DevaContextValue {
    state: DevaState;
    isOpen: boolean;
    isMinimized: boolean;
    isDisabled: boolean;
    appLoading: boolean;
    introVisible: boolean;
    proactiveBubbleVisible: boolean;
    message: string;
    history: DevaMessageEntry[];
    tourStep: number | null;
    currentRouteKey: PortfolioDestination | 'projectDetail';
    highlightedSectionId: string | null;
    finishAppLoading: () => void;
    dismissProactiveBubble: () => void;
    openPanel: () => void;
    closePanel: () => void;
    minimize: () => void;
    restore: () => void;
    disableDeva: () => void;
    enableDeva: () => void;
    dismissIntro: () => void;
    reopenIntro: () => void;
    triggerContextualHelp: () => void;
    nextGuidance: () => void;
    startTour: () => void;
    nextTourStep: () => void;
    stopTour: () => void;
    navigateWithDeva: (
        destination: PortfolioDestination,
        sectionId?: string,
        customMessage?: string
    ) => void;
    runQuickAction: (action: DevaQuickAction) => void;
    askDeva: (rawInput: string) => void;
    notifyState: (nextState: DevaState, msg: string) => void;
    runTerminalDevaCommand: (args: string[]) => TerminalDevaResult;
}

const DevaContext = createContext<DevaContextValue | null>(null);

export function DevaProvider({
    children,
    onNavigateOverride,
    currentPathOverride,
}: {
    children: React.ReactNode;
    onNavigateOverride?: (path: string) => void;
    currentPathOverride?: string;
}) {
    const page = usePage<SharedInertiaProps>();
    const locale = page.props.locale === 'en' ? 'en' : 'id';
    const copy = DEVA_BILINGUAL_COPY[locale];
    const dbDialogues = page.props.site?.devaDialogues;
    const pathname = currentPathOverride ?? page.url.split('?')[0] ?? '/';
    const { playSound, playWhenUnlocked } = useAudio();

    const [appLoading, setAppLoading] = useState<boolean>(() => {
        if (typeof window === 'undefined') return false;
        if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
            return false;
        }
        return true;
    });

    const [isDisabled, setIsDisabled] = useState<boolean>(() => {
        try {
            return localStorage.getItem(DISABLED_KEY) === 'true';
        } catch {
            return false;
        }
    });

    const [isMinimized, setIsMinimized] = useState<boolean>(() => {
        try {
            return localStorage.getItem(MINIMIZED_KEY) === 'true';
        } catch {
            return false;
        }
    });

    const [introVisible, setIntroVisible] = useState<boolean>(() => {
        try {
            return localStorage.getItem(INTRO_SEEN_KEY) !== 'true';
        } catch {
            return false;
        }
    });

    const [tipDismissed, setTipDismissed] = useState<boolean>(() => {
        try {
            return localStorage.getItem(TIP_DISMISSED_KEY) === 'true';
        } catch {
            return false;
        }
    });

    const [isOpen, setIsOpen] = useState(false);
    const [state, setState] = useState<DevaState>(() => (isMinimized || isDisabled ? 'hidden' : 'idle'));
    const [message, setMessage] = useState<string>(copy.initialGreeting);
    const [history, setHistory] = useState<DevaMessageEntry[]>([
        { id: 'init-1', sender: 'deva', text: copy.initialGreeting },
    ]);
    const [tourStep, setTourStep] = useState<number | null>(null);
    const [guideCursor, setGuideCursor] = useState<number>(0);
    const [highlightedSectionId, setHighlightedSectionId] = useState<string | null>(null);

    const idleTimerRef = useRef<number | null>(null);
    const highlightTimerRef = useRef<number | null>(null);
    const scrollTimerRef = useRef<number | null>(null);
    const askTimerRef = useRef<number | null>(null);
    const msgSeqRef = useRef(2);
    const bootSoundPlayedRef = useRef(false);

    const currentRouteKey = useMemo(() => resolveRouteKey(pathname), [pathname]);

    const getDbContextualMessage = useCallback(
        (routeKey: PortfolioDestination | 'projectDetail'): string => {
            if (dbDialogues) {
                const match = Object.values(dbDialogues).find((d) => d.context === routeKey);
                if (match) {
                    return locale === 'en' ? match.en : match.id;
                }
            }
            return copy.contextual[routeKey];
        },
        [copy.contextual, dbDialogues, locale]
    );

    const appendHistory = useCallback((entry: Omit<DevaMessageEntry, 'id'>) => {
        const id = `msg-${msgSeqRef.current++}`;
        setHistory((prev) => [...prev.slice(-17), { ...entry, id }]);
    }, []);

    const scheduleIdle = useCallback((delayMs = 2400) => {
        if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
        idleTimerRef.current = window.setTimeout(() => {
            setState((prev) => (prev === 'hidden' ? 'hidden' : 'idle'));
        }, delayMs);
    }, []);

    // Record contextual routes already visited cleanly without nagging twice
    useEffect(() => {
        try {
            const raw = localStorage.getItem(SEEN_ROUTES_KEY);
            const seen: string[] = raw ? JSON.parse(raw) : [];
            if (!seen.includes(currentRouteKey)) {
                localStorage.setItem(SEEN_ROUTES_KEY, JSON.stringify([...seen, currentRouteKey]));
            }
        } catch {
            // Storage unavailable.
        }
    }, [currentRouteKey]);

    useEffect(() => {
        return () => {
            if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
            if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
            if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
            if (askTimerRef.current) window.clearTimeout(askTimerRef.current);
        };
    }, []);

    useEffect(() => {
        try {
            localStorage.setItem(MINIMIZED_KEY, String(isMinimized));
        } catch {
            // Storage unavailable.
        }
    }, [isMinimized]);

    useEffect(() => {
        try {
            localStorage.setItem(DISABLED_KEY, String(isDisabled));
        } catch {
            // Storage unavailable.
        }
    }, [isDisabled]);

    const visitPath = useCallback(
        (targetPath: string) => {
            if (onNavigateOverride) {
                onNavigateOverride(targetPath);
                return;
            }
            router.visit(targetPath);
        },
        [onNavigateOverride]
    );

    const dismissProactiveBubble = useCallback(() => {
        setTipDismissed(true);
        try {
            localStorage.setItem(TIP_DISMISSED_KEY, 'true');
        } catch {
            // Ignore storage errors.
        }
    }, []);

    const finishAppLoading = useCallback(() => {
        setAppLoading(false);
        if (!bootSoundPlayedRef.current) {
            bootSoundPlayedRef.current = true;
            playWhenUnlocked('bootReady');
        }
    }, [playWhenUnlocked]);

    const highlightSection = useCallback((sectionId?: string) => {
        if (!sectionId) return;
        if (highlightTimerRef.current) window.clearTimeout(highlightTimerRef.current);
        if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
        setHighlightedSectionId(sectionId);
        scrollTimerRef.current = window.setTimeout(() => {
            const el = document.querySelector(`[data-deva-section="${sectionId}"]`);
            if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }, 160);
        highlightTimerRef.current = window.setTimeout(() => {
            setHighlightedSectionId(null);
        }, 2000);
    }, []);

    const notifyState = useCallback(
        (nextState: DevaState, msg: string) => {
            setMessage(msg);
            appendHistory({ sender: 'deva', text: msg });
            if (!isMinimized && !isDisabled) {
                setState(nextState);
                scheduleIdle(2400);
            }
        },
        [appendHistory, isDisabled, isMinimized, scheduleIdle]
    );

    const dismissIntro = useCallback(() => {
        setIntroVisible(false);
        try {
            localStorage.setItem(INTRO_SEEN_KEY, 'true');
        } catch {
            // Ignore storage errors.
        }
        if (!isMinimized && !isDisabled) {
            setState('greeting');
            scheduleIdle(1800);
        }
    }, [isDisabled, isMinimized, scheduleIdle]);

    const reopenIntro = useCallback(() => {
        setIsDisabled(false);
        setIntroVisible(true);
        playSound('modalOpen');
    }, [playSound]);

    const openPanel = useCallback(() => {
        dismissProactiveBubble();
        setIsDisabled(false);
        setIsMinimized(false);
        setIsOpen(true);
        setState('greeting');
        const ctxMsg = getDbContextualMessage(currentRouteKey);
        setMessage(ctxMsg);
        setHistory((prev) => {
            if (prev[prev.length - 1]?.text === ctxMsg) return prev;
            const id = `msg-${msgSeqRef.current++}`;
            return [...prev.slice(-17), { id, sender: 'deva', text: ctxMsg }];
        });
        playSound('devaAppear');
        scheduleIdle(1800);
    }, [currentRouteKey, dismissProactiveBubble, getDbContextualMessage, playSound, scheduleIdle]);

    const closePanel = useCallback(() => {
        setIsOpen(false);
        setState(isMinimized || isDisabled ? 'hidden' : 'idle');
        playSound('modalClose');
    }, [isDisabled, isMinimized, playSound]);

    const minimize = useCallback(() => {
        dismissProactiveBubble();
        setIsOpen(false);
        setIsMinimized(true);
        setState('hidden');
        setMessage(copy.hidden);
        playSound('modalClose');
    }, [copy.hidden, dismissProactiveBubble, playSound]);

    const restore = useCallback(() => {
        setIsDisabled(false);
        setIsMinimized(false);
        setState('greeting');
        setMessage(copy.restored);
        playSound('devaAppear');
        scheduleIdle(1800);
    }, [copy.restored, playSound, scheduleIdle]);

    const disableDeva = useCallback(() => {
        dismissProactiveBubble();
        setIsOpen(false);
        setIsDisabled(true);
        setState('hidden');
        playSound('modalClose');
    }, [dismissProactiveBubble, playSound]);

    const enableDeva = useCallback(() => {
        setIsDisabled(false);
        setIsMinimized(false);
        setState('greeting');
        setMessage(copy.restored);
        playSound('devaAppear');
        scheduleIdle(1800);
    }, [copy.restored, playSound, scheduleIdle]);

    const triggerContextualHelp = useCallback(() => {
        const ctxMsg = getDbContextualMessage(currentRouteKey);
        setState('guiding');
        setMessage(ctxMsg);
        appendHistory({ sender: 'deva', text: ctxMsg });
        playSound('devaRespond');
        scheduleIdle(2200);
    }, [appendHistory, currentRouteKey, getDbContextualMessage, playSound, scheduleIdle]);

    const navigateWithDeva = useCallback(
        (destination: PortfolioDestination, sectionId?: string, customMessage?: string) => {
            const targetPath = DESTINATION_PATHS[destination];
            const reply = customMessage ?? copy.navigation[destination];
            setMessage(reply);
            appendHistory({ sender: 'deva', text: reply, destination, sectionId });
            if (!isMinimized && !isDisabled) {
                setState('navigation');
                scheduleIdle(2000);
            }
            playSound('navigate');
            visitPath(targetPath);
            if (sectionId) {
                highlightSection(sectionId);
            }
        },
        [appendHistory, copy.navigation, highlightSection, isDisabled, isMinimized, playSound, scheduleIdle, visitPath]
    );

    const nextGuidance = useCallback(() => {
        const queue = copy.nextGuidanceQueue;
        const step = queue[guideCursor % queue.length];
        setGuideCursor((prev) => prev + 1);
        setState('guiding');
        setMessage(step.text);
        appendHistory({
            sender: 'deva',
            text: step.text,
            destination: step.dest,
            sectionId: step.section,
        });
        playSound('devaRespond');
        scheduleIdle(2600);
    }, [appendHistory, copy.nextGuidanceQueue, guideCursor, playSound, scheduleIdle]);

    const startTour = useCallback(() => {
        const first = DEVA_TOUR_STEPS[0];
        const title = locale === 'en' ? first.titleEn : first.titleId;
        const narration = locale === 'en' ? first.narrationEn : first.narrationId;
        setTourStep(0);
        setIsDisabled(false);
        setIsMinimized(false);
        setIsOpen(true);
        navigateWithDeva(first.destination, first.sectionId, `${title}: ${narration}`);
    }, [locale, navigateWithDeva]);

    const nextTourStep = useCallback(() => {
        if (tourStep === null) return;
        const nextIdx = tourStep + 1;
        if (nextIdx >= DEVA_TOUR_STEPS.length) {
            setTourStep(null);
            setState('success');
            setMessage(copy.tourFinished);
            appendHistory({ sender: 'deva', text: copy.tourFinished });
            playSound('gameSuccess');
            scheduleIdle(2400);
            return;
        }
        const step = DEVA_TOUR_STEPS[nextIdx];
        const title = locale === 'en' ? step.titleEn : step.titleId;
        const narration = locale === 'en' ? step.narrationEn : step.narrationId;
        setTourStep(nextIdx);
        navigateWithDeva(step.destination, step.sectionId, `${title}: ${narration}`);
    }, [appendHistory, copy.tourFinished, locale, navigateWithDeva, playSound, scheduleIdle, tourStep]);

    const stopTour = useCallback(() => {
        setTourStep(null);
        setState('idle');
    }, []);

    const runQuickAction = useCallback(
        (action: DevaQuickAction) => {
            const reply = locale === 'en' ? action.replyEn : action.replyId;
            navigateWithDeva(action.destination, action.sectionId, reply);
        },
        [locale, navigateWithDeva]
    );

    const askDeva = useCallback(
        (rawInput: string) => {
            const trimmed = rawInput.trim();
            if (!trimmed) return;

            appendHistory({ sender: 'user', text: trimmed });
            if (askTimerRef.current) window.clearTimeout(askTimerRef.current);
            setState('thinking');
            setMessage(copy.thinking);

            askTimerRef.current = window.setTimeout(() => {
                if (trimmed.toLowerCase().includes('tur') || trimmed.toLowerCase().includes('tour')) {
                    startTour();
                    return;
                }

                const matched = matchDevaIntent(trimmed);
                if (!matched) {
                    setState('error');
                    setMessage(copy.unknownQuery);
                    appendHistory({ sender: 'deva', text: copy.unknownQuery });
                    playSound('gameError');
                    scheduleIdle(2600);
                    return;
                }

                const reply = locale === 'en' ? matched.replyEn : matched.replyId;
                if (matched.destination) {
                    navigateWithDeva(matched.destination, matched.sectionId, reply);
                    return;
                }

                setState(matched.resultingState ?? 'speaking');
                setMessage(reply);
                appendHistory({ sender: 'deva', text: reply });
                playSound('devaRespond');
                scheduleIdle(2400);
            }, 200);
        },
        [appendHistory, copy.thinking, copy.unknownQuery, locale, navigateWithDeva, playSound, scheduleIdle, startTour]
    );

    const runTerminalDevaCommand = useCallback(
        (args: string[]): TerminalDevaResult => {
            const sub = (args[0] ?? '').toLowerCase();

            if (!sub || sub === 'hello' || sub === 'hi' || sub === 'halo') {
                if (!isMinimized && !isDisabled) {
                    setState('greeting');
                    setMessage(copy.terminalHello);
                    scheduleIdle(2000);
                }
                playSound('devaRespond');
                return { outputLines: ['DEVA:', `"${copy.terminalHello}"`] };
            }

            if (sub === 'help') {
                playSound('devaRespond');
                return { outputLines: copy.terminalHelp };
            }

            if (sub === 'guide') {
                if (!isMinimized && !isDisabled) {
                    setState('guiding');
                    setMessage(copy.terminalGuide);
                    scheduleIdle(2400);
                }
                playSound('devaRespond');
                return { outputLines: ['DEVA:', `"${copy.terminalGuide}"`] };
            }

            if (sub === 'tour' || sub === 'tur') {
                startTour();
                const first = DEVA_TOUR_STEPS[0];
                const title = locale === 'en' ? first.titleEn : first.titleId;
                return {
                    outputLines: ['DEVA:', `"${title}"`],
                    navigatedTo: DESTINATION_PATHS[first.destination],
                };
            }

            if (sub === 'hide') {
                minimize();
                return { outputLines: ['DEVA:', `"${copy.hidden}"`] };
            }

            if (sub === 'show' || sub === 'restore') {
                restore();
                return { outputLines: ['DEVA:', `"${copy.restored}"`] };
            }

            const destinationMap: Record<string, { dest: PortfolioDestination; section?: string; reply: string }> = {
                projects: { dest: 'projects', section: 'projects-list', reply: copy.terminalProjects },
                certificates: { dest: 'certificates', section: 'certificates-grid', reply: copy.navigation.certificates },
                about: { dest: 'about', section: 'about-profile', reply: copy.navigation.about },
                skills: { dest: 'skills', section: 'skills-matrix', reply: copy.navigation.skills },
                experience: { dest: 'experience', section: 'experience-timeline', reply: copy.navigation.experience },
                workspace: { dest: 'workspace', reply: copy.navigation.workspace },
                games: { dest: 'games', section: 'games-hub', reply: copy.navigation.games },
                contact: { dest: 'contact', section: 'contact-form-section', reply: copy.navigation.contact },
                home: { dest: 'home', reply: copy.navigation.home },
            };

            const routeMatch = destinationMap[sub];
            if (routeMatch) {
                navigateWithDeva(routeMatch.dest, routeMatch.section, routeMatch.reply);
                return {
                    outputLines: [
                        'DEVA:',
                        `"${routeMatch.reply}"`,
                        `[${DESTINATION_PATHS[routeMatch.dest]}]`,
                    ],
                    navigatedTo: DESTINATION_PATHS[routeMatch.dest],
                };
            }

            if (!isMinimized && !isDisabled) {
                setState('error');
                setMessage(copy.unknownTerminalCmd);
                scheduleIdle(2200);
            }
            playSound('gameError');
            return { outputLines: ['DEVA:', `"${copy.unknownTerminalCmd}"`] };
        },
        [copy, isDisabled, isMinimized, locale, minimize, navigateWithDeva, playSound, restore, scheduleIdle, startTour]
    );

    const proactiveBubbleVisible =
        !appLoading && !introVisible && !isOpen && !isMinimized && !isDisabled && !tipDismissed;

    return React.createElement(
        DevaContext.Provider,
        {
            value: {
                state,
                isOpen,
                isMinimized,
                isDisabled,
                appLoading,
                introVisible,
                proactiveBubbleVisible,
                message,
                history,
                tourStep,
                currentRouteKey,
                highlightedSectionId,
                finishAppLoading,
                dismissProactiveBubble,
                openPanel,
                closePanel,
                minimize,
                restore,
                disableDeva,
                enableDeva,
                dismissIntro,
                reopenIntro,
                triggerContextualHelp,
                nextGuidance,
                startTour,
                nextTourStep,
                stopTour,
                navigateWithDeva,
                runQuickAction,
                askDeva,
                notifyState,
                runTerminalDevaCommand,
            },
        },
        children
    );
}

export function useDeva(): DevaContextValue {
    const ctx = useContext(DevaContext);
    if (!ctx) {
        throw new Error('useDeva must be used within DevaProvider');
    }
    return ctx;
}

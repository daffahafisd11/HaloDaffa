import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Power, Send, Volume2, VolumeX, X } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { useAudio } from '@/features/audio/AudioContext';
import { useLocale } from '@/hooks/useLocale';
import { DEVA_BILINGUAL_COPY, DEVA_TOUR_STEPS } from '../data/devaMessages';
import { useDeva } from '../hooks/useDeva';
import { DevaCharacter } from './DevaCharacter';
import { DevaQuickActions } from './DevaQuickActions';

export function DevaAssistantPanel() {
    const {
        state,
        isOpen,
        isMinimized,
        isDisabled,
        proactiveBubbleVisible,
        history,
        tourStep,
        currentRouteKey,
        dismissProactiveBubble,
        openPanel,
        closePanel,
        minimize,
        restore,
        disableDeva,
        triggerContextualHelp,
        nextGuidance,
        startTour,
        nextTourStep,
        stopTour,
        navigateWithDeva,
        runQuickAction,
        askDeva,
    } = useDeva();

    const { prefs, toggleEnabled } = useAudio();
    const { locale, dict } = useLocale();
    const [query, setQuery] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);
    const feedEndRef = useRef<HTMLDivElement>(null);

    const isInteractiveWorkspace = currentRouteKey === 'terminal' || currentRouteKey === 'games';
    const isWorkspaceRoute =
        typeof window !== 'undefined' && window.location.pathname.startsWith('/workspace');
    const copy = DEVA_BILINGUAL_COPY[locale];

    useEffect(() => {
        if (isOpen) {
            feedEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [history, isOpen]);

    useEffect(() => {
        if (!isOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                closePanel();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [isOpen, closePanel]);

    if (isDisabled) {
        return null;
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!query.trim()) return;
        askDeva(query);
        setQuery('');
    };

    const positionClass = isWorkspaceRoute
        ? 'bottom-9 right-3 lg:bottom-10 lg:right-5'
        : 'bottom-[calc(4rem+env(safe-area-inset-bottom))] right-3 lg:bottom-5 lg:right-5';

    if (isMinimized) {
        return (
            <div className={`fixed z-40 hidden lg:block ${positionClass}`}>
                <motion.button
                    type="button"
                    whileHover={{ scale: 1.04, y: -1 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={restore}
                    aria-label={dict.deva.restoreLabel}
                    className="inline-flex h-11 items-center gap-2 rounded-lg border px-3 text-xs font-medium"
                    style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-subtle)',
                        color: 'var(--text-primary)',
                        boxShadow: 'var(--shadow-panel)',
                    }}
                >
                    <DevaCharacter state="hidden" size="xs" />
                    <span className="font-mono text-[11px] font-semibold tracking-wide" style={{ color: 'var(--accent)' }}>
                        DEVA
                    </span>
                </motion.button>
            </div>
        );
    }

    return (
        <div className={`fixed z-40 flex flex-col items-end ${positionClass}`}>
            <AnimatePresence>
                {isOpen && (
                    <motion.section
                        role="dialog"
                        aria-label={dict.deva.role}
                        initial={{ opacity: 0, y: 14, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.96 }}
                        transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                        className="mb-2.5 flex max-h-[72dvh] w-[min(22.5rem,calc(100vw-1.5rem))] flex-col rounded-xl border p-4"
                        style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)',
                            boxShadow: 'var(--shadow-panel)',
                        }}
                    >
                        <div className="mb-3 flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2.5">
                                <DevaCharacter state={state} size="sm" />
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h2 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                                            Deva
                                        </h2>
                                        <span
                                            className="rounded px-1.5 py-0.5 font-mono text-[10px] font-medium"
                                            style={{
                                                backgroundColor: 'var(--bg-panel)',
                                                color: 'var(--accent-ink)',
                                            }}
                                        >
                                            {dict.deva.states[state] ?? state}
                                        </span>
                                    </div>
                                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                                        {dict.deva.role}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-1">
                                <button
                                    type="button"
                                    onClick={toggleEnabled}
                                    aria-label={prefs.enabled ? dict.audio.soundOff : dict.audio.soundOn}
                                    title={prefs.enabled ? dict.audio.soundOff : dict.audio.soundOn}
                                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors"
                                    style={{
                                        borderColor: 'var(--border-subtle)',
                                        color: prefs.enabled ? 'var(--accent)' : 'var(--text-secondary)',
                                    }}
                                >
                                    {prefs.enabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                                </button>
                                <button
                                    type="button"
                                    onClick={minimize}
                                    aria-label={dict.deva.minimizeLabel}
                                    title={dict.deva.minimizeLabel}
                                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors"
                                    style={{
                                        borderColor: 'var(--border-subtle)',
                                        color: 'var(--text-secondary)',
                                    }}
                                >
                                    <Minus className="h-3.5 w-3.5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={disableDeva}
                                    aria-label={dict.deva.disableDeva}
                                    title={dict.deva.disableDeva}
                                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors"
                                    style={{
                                        borderColor: 'var(--border-subtle)',
                                        color: 'var(--text-secondary)',
                                    }}
                                >
                                    <Power className="h-3.5 w-3.5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={closePanel}
                                    aria-label={dict.deva.closeLabel}
                                    title={dict.deva.closeLabel}
                                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors"
                                    style={{
                                        borderColor: 'var(--border-subtle)',
                                        color: 'var(--text-secondary)',
                                    }}
                                >
                                    <X className="h-3.5 w-3.5" />
                                </button>
                            </div>
                        </div>

                        {tourStep !== null && (
                            <div
                                className="mb-3 flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs"
                                style={{
                                    backgroundColor: 'var(--accent-muted)',
                                    borderColor: 'var(--accent)',
                                }}
                            >
                                <span className="font-mono font-semibold" style={{ color: 'var(--accent-ink)' }}>
                                    {locale === 'en' ? 'Tour' : 'Tur'} {tourStep + 1} / {DEVA_TOUR_STEPS.length}
                                </span>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={nextTourStep}
                                        className="rounded-md px-2.5 py-1 text-xs font-semibold"
                                        style={{
                                            backgroundColor: 'var(--accent-solid)',
                                            color: 'var(--accent-solid-ink)',
                                        }}
                                    >
                                        {tourStep + 1 >= DEVA_TOUR_STEPS.length
                                            ? locale === 'en'
                                                ? 'Finish'
                                                : 'Selesai'
                                            : locale === 'en'
                                              ? 'Next'
                                              : 'Lanjut'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={stopTour}
                                        className="rounded-md px-2 py-1 text-xs"
                                        style={{ color: 'var(--text-primary)' }}
                                    >
                                        Stop
                                    </button>
                                </div>
                            </div>
                        )}

                        <div
                            className="mb-3 flex-1 space-y-2 overflow-y-auto rounded-lg border p-3 text-xs leading-relaxed"
                            style={{
                                backgroundColor: 'var(--bg-elevated)',
                                borderColor: 'var(--border-subtle)',
                                maxHeight: '11.5rem',
                            }}
                        >
                            {history.map((entry) => (
                                <div
                                    key={entry.id}
                                    className={`flex ${entry.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                                >
                                    <div
                                        className="max-w-[90%] space-y-1.5 rounded-lg px-2.5 py-1.5"
                                        style={{
                                            backgroundColor:
                                                entry.sender === 'user' ? 'var(--accent-muted)' : 'var(--bg-surface)',
                                            border: '1px solid var(--border-subtle)',
                                            color: 'var(--text-primary)',
                                        }}
                                    >
                                        <p>{entry.text}</p>
                                        {entry.sender === 'deva' && entry.destination && (
                                            <button
                                                type="button"
                                                onClick={() => navigateWithDeva(entry.destination!, entry.sectionId)}
                                                className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold underline underline-offset-2"
                                                style={{ color: 'var(--accent-ink)' }}
                                            >
                                                <span>/{entry.destination === 'home' ? '' : entry.destination}</span>
                                                <ArrowRight className="h-3 w-3" />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                            <div ref={feedEndRef} />
                        </div>

                        <div className="mb-2.5 flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                onClick={triggerContextualHelp}
                                className="rounded-md border px-2 py-1 font-mono text-[11px]"
                                style={{
                                    borderColor: 'var(--border-subtle)',
                                    backgroundColor: 'var(--bg-elevated)',
                                    color: 'var(--accent-ink)',
                                }}
                            >
                                {dict.deva.contextualButton}
                            </button>
                            <button
                                type="button"
                                onClick={nextGuidance}
                                className="rounded-md border px-2 py-1 font-mono text-[11px]"
                                style={{
                                    borderColor: 'var(--border-subtle)',
                                    backgroundColor: 'var(--bg-elevated)',
                                    color: 'var(--text-primary)',
                                }}
                            >
                                {dict.deva.nextGuide}
                            </button>
                            <button
                                type="button"
                                onClick={startTour}
                                className="rounded-md border px-2 py-1 font-mono text-[11px]"
                                style={{
                                    borderColor: 'var(--border-subtle)',
                                    backgroundColor: 'var(--bg-elevated)',
                                    color: 'var(--accent-amber-ink)',
                                }}
                            >
                                {dict.deva.tourButton}
                            </button>
                        </div>

                        <div className="mb-2.5 flex flex-wrap gap-1.5">
                            {copy.suggestedPrompts.map((prompt) => (
                                <button
                                    key={prompt}
                                    type="button"
                                    onClick={() => askDeva(prompt)}
                                    className="rounded-md border px-2 py-1 text-[11px] transition-colors"
                                    style={{
                                        backgroundColor: 'var(--bg-elevated)',
                                        borderColor: 'var(--border-subtle)',
                                        color: 'var(--text-secondary)',
                                    }}
                                >
                                    {prompt}
                                </button>
                            ))}
                        </div>

                        <div className="mb-3">
                            <DevaQuickActions currentRouteKey={currentRouteKey} onSelect={runQuickAction} />
                        </div>

                        <form onSubmit={handleSubmit} className="flex gap-2">
                            <label htmlFor="deva-query-input" className="sr-only">
                                {dict.deva.inputPlaceholder}
                            </label>
                            <input
                                ref={inputRef}
                                id="deva-query-input"
                                type="text"
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                placeholder={dict.deva.inputPlaceholder}
                                className="min-h-10 flex-1 rounded-lg border px-3 text-xs"
                                style={{
                                    backgroundColor: 'var(--bg-canvas)',
                                    borderColor: 'var(--border-strong)',
                                    color: 'var(--text-primary)',
                                }}
                            />
                            <button
                                type="submit"
                                aria-label={dict.deva.send}
                                className="inline-flex min-h-10 items-center gap-1 rounded-lg px-3.5 text-xs font-semibold transition-colors"
                                style={{
                                    backgroundColor: 'var(--accent-solid)',
                                    color: 'var(--accent-solid-ink)',
                                }}
                            >
                                <Send className="h-3.5 w-3.5" />
                            </button>
                        </form>
                    </motion.section>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {proactiveBubbleVisible && !isInteractiveWorkspace && (
                    <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 6, scale: 0.96 }}
                        className="mb-2 hidden max-w-[17rem] items-start gap-2 rounded-xl border px-3 py-2 text-xs lg:flex"
                        style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-primary)',
                            boxShadow: 'var(--shadow-panel)',
                        }}
                    >
                        <button type="button" onClick={openPanel} className="text-left leading-snug hover:underline">
                            {copy.proactiveTip}
                        </button>
                        <button
                            type="button"
                            onClick={dismissProactiveBubble}
                            aria-label={dict.nav.close}
                            className="ml-1 shrink-0 rounded p-0.5"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            <X className="h-3.5 w-3.5" />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                type="button"
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={isOpen ? closePanel : openPanel}
                aria-expanded={isOpen}
                aria-label={isOpen ? dict.deva.closeLabel : dict.deva.openLabel}
                className="group hidden min-h-11 items-center gap-2 rounded-xl border px-2.5 py-1.5 lg:inline-flex"
                style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: isOpen ? 'var(--accent)' : 'var(--border-subtle)',
                    boxShadow: 'var(--shadow-panel)',
                }}
            >
                <DevaCharacter state={state} size="sm" />
                <span className="pr-1 text-left">
                    <span className="block font-mono text-xs font-semibold" style={{ color: 'var(--accent-ink)' }}>
                        Deva
                    </span>
                    <span className="block text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                        {dict.deva.states[state] ?? state}
                    </span>
                </span>
            </motion.button>
        </div>
    );
}

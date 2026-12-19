import { AnimatePresence, motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { HaloDaffaLogo } from '@/components/HaloDaffaLogo';
import { useLocale } from '@/hooks/useLocale';
import { DevaCharacter } from './DevaCharacter';

interface DevaLoadingScreenProps {
    visible: boolean;
    onComplete: () => void;
}

interface CodeLine {
    tokens: { text: string; color: string; italic?: boolean }[];
}

const CODE_LINES: CodeLine[] = [
    {
        tokens: [{ text: '// HaloDaffa runtime bootstrap', color: 'var(--syn-comment)', italic: true }],
    },
    {
        tokens: [
            { text: 'const ', color: 'var(--syn-keyword)' },
            { text: 'portfolio', color: 'var(--syn-variable)' },
            { text: ' = {', color: 'var(--syn-punct)' },
        ],
    },
    {
        tokens: [
            { text: '  name', color: 'var(--syn-property)' },
            { text: ': ', color: 'var(--syn-punct)' },
            { text: '"Daffa Hafisd Prabowo"', color: 'var(--syn-string)' },
            { text: ',', color: 'var(--syn-punct)' },
        ],
    },
    {
        tokens: [
            { text: '  brand', color: 'var(--syn-property)' },
            { text: ': ', color: 'var(--syn-punct)' },
            { text: '"HaloDaffa"', color: 'var(--syn-string)' },
            { text: ',', color: 'var(--syn-punct)' },
        ],
    },
    {
        tokens: [
            { text: '  role', color: 'var(--syn-property)' },
            { text: ': ', color: 'var(--syn-punct)' },
            { text: '"Junior Backend Developer"', color: 'var(--syn-string)' },
            { text: ',', color: 'var(--syn-punct)' },
        ],
    },
    {
        tokens: [
            { text: '  version', color: 'var(--syn-property)' },
            { text: ': ', color: 'var(--syn-punct)' },
            { text: '2.0', color: 'var(--syn-number)' },
        ],
    },
    {
        tokens: [{ text: '};', color: 'var(--syn-punct)' }],
    },
    { tokens: [] },
    {
        tokens: [
            { text: 'async function ', color: 'var(--syn-keyword)' },
            { text: 'initializePortfolio', color: 'var(--syn-function)' },
            { text: '() {', color: 'var(--syn-punct)' },
        ],
    },
    {
        tokens: [
            { text: '  await ', color: 'var(--syn-keyword)' },
            { text: 'loadProjects', color: 'var(--syn-function)' },
            { text: '();', color: 'var(--syn-punct)' },
        ],
    },
    {
        tokens: [
            { text: '  await ', color: 'var(--syn-keyword)' },
            { text: 'loadExperience', color: 'var(--syn-function)' },
            { text: '();', color: 'var(--syn-punct)' },
        ],
    },
    {
        tokens: [
            { text: '  await ', color: 'var(--syn-keyword)' },
            { text: 'initializeWorkspace', color: 'var(--syn-function)' },
            { text: '();', color: 'var(--syn-punct)' },
        ],
    },
    { tokens: [] },
    {
        tokens: [
            { text: '  return ', color: 'var(--syn-keyword)' },
            { text: '"Welcome to HaloDaffa"', color: 'var(--syn-string)' },
            { text: ';', color: 'var(--syn-punct)' },
        ],
    },
    {
        tokens: [{ text: '}', color: 'var(--syn-punct)' }],
    },
];

const STATUS_STAGES = {
    id: [
        'Menginisialisasi HaloDaffa...',
        'Memuat data portofolio...',
        'Menyiapkan workspace...',
        'Menginisialisasi Deva...',
        'Siap.',
    ],
    en: [
        'Initializing HaloDaffa...',
        'Loading portfolio data...',
        'Preparing workspace...',
        'Initializing Deva...',
        'Ready.',
    ],
};

export function DevaLoadingScreen({ visible, onComplete }: DevaLoadingScreenProps) {
    const { locale, dict } = useLocale();
    const [visibleLines, setVisibleLines] = useState(1);
    const [stageIndex, setStageIndex] = useState(0);

    const stages = STATUS_STAGES[locale === 'en' ? 'en' : 'id'];

    useEffect(() => {
        if (!visible) return;

        const prefersReduced =
            typeof window !== 'undefined' &&
            window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

        if (prefersReduced) {
            setVisibleLines(CODE_LINES.length);
            setStageIndex(stages.length - 1);
            const quickDone = window.setTimeout(onComplete, 450);
            return () => window.clearTimeout(quickDone);
        }

        const lineTimers: number[] = [];
        const totalStreamMs = 2850;
        const stepMs = Math.floor(totalStreamMs / CODE_LINES.length);

        CODE_LINES.forEach((_, idx) => {
            const t = window.setTimeout(() => {
                setVisibleLines(idx + 1);
            }, idx * stepMs);
            lineTimers.push(t);
        });

        const stageTimings = [0, 720, 1520, 2320, 3050];
        stageTimings.forEach((ms, idx) => {
            const t = window.setTimeout(() => {
                setStageIndex(idx);
            }, ms);
            lineTimers.push(t);
        });

        const doneTimer = window.setTimeout(onComplete, 3600);
        lineTimers.push(doneTimer);

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onComplete();
            }
        };
        window.addEventListener('keydown', onKeyDown);

        return () => {
            lineTimers.forEach((id) => window.clearTimeout(id));
            window.removeEventListener('keydown', onKeyDown);
        };
    }, [visible, onComplete, stages.length]);

    const isReady = stageIndex >= stages.length - 1;
    const progressPct = Math.min(100, Math.round((visibleLines / CODE_LINES.length) * 100));

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    role="status"
                    aria-live="polite"
                    aria-label={dict.common.loadingApp}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-[60] flex flex-col items-center justify-center px-4 py-6 sm:px-6"
                    style={{ backgroundColor: 'var(--bg-canvas)' }}
                >
                    <motion.div
                        initial={{ opacity: 0, y: 14, scale: 0.985 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.985 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="w-full max-w-lg overflow-hidden rounded-xl border"
                        style={{
                            backgroundColor: 'var(--code-bg)',
                            borderColor: 'var(--code-border)',
                            boxShadow: '0 22px 46px -16px rgba(20, 24, 31, 0.45)',
                        }}
                    >
                        {/* Dark Window Header matching code theme */}
                        <div
                            className="flex items-center justify-between border-b px-4 py-2.5"
                            style={{
                                backgroundColor: 'var(--code-header)',
                                borderColor: 'var(--code-border)',
                            }}
                        >
                            <div className="flex items-center gap-2.5 font-mono text-[11px]">
                                <HaloDaffaLogo size="sm" />
                                <span
                                    className="inline-block h-2 w-2 rounded-full transition-colors duration-300"
                                    style={{ backgroundColor: isReady ? 'var(--code-success)' : 'var(--code-accent)' }}
                                />
                                <span className="font-semibold" style={{ color: 'var(--code-accent)' }}>
                                    HALODAFFA // DEVA
                                </span>
                                <span className="hidden sm:inline" style={{ color: 'var(--code-secondary)' }}>
                                    bootstrap.ts
                                </span>
                            </div>

                            <button
                                type="button"
                                onClick={onComplete}
                                className="min-h-8 rounded-md px-2.5 font-mono text-[11px] font-medium transition-colors hover:bg-white/5"
                                style={{ color: 'var(--code-secondary)' }}
                            >
                                {dict.common.skipLoading}
                            </button>
                        </div>

                        {/* Silky-Smooth Dark-Mode Syntax Highlighted Stream */}
                        <div
                            className="min-h-[19.5rem] overflow-x-auto px-4 py-4 font-mono text-[11px] leading-[1.6] sm:min-h-[21rem] sm:px-5 sm:text-xs"
                            style={{ backgroundColor: 'var(--code-bg)' }}
                        >
                            {CODE_LINES.slice(0, visibleLines).map((line, idx) => {
                                const isCurrent = idx === visibleLines - 1 && !isReady;
                                return (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -8 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                                        className="flex min-h-[1.35em] items-center rounded px-1.5 transition-colors duration-300"
                                        style={{
                                            backgroundColor: isCurrent ? 'var(--code-active)' : 'transparent',
                                        }}
                                    >
                                        <span
                                            className="mr-4 inline-block w-5 shrink-0 select-none text-right text-[10px] transition-colors duration-300"
                                            style={{ color: isCurrent ? 'var(--code-accent)' : 'var(--code-muted)' }}
                                        >
                                            {idx + 1}
                                        </span>
                                        <span className="whitespace-pre">
                                            {line.tokens.map((tok, tIdx) => (
                                                <span
                                                    key={tIdx}
                                                    className={tok.italic ? 'italic' : 'font-medium'}
                                                    style={{ color: tok.color }}
                                                >
                                                    {tok.text}
                                                </span>
                                            ))}
                                            {isCurrent && (
                                                <span
                                                    aria-hidden="true"
                                                    className="code-cursor-blink ml-0.5 inline-block h-3.5 w-1.5 align-middle"
                                                    style={{ backgroundColor: 'var(--code-accent)' }}
                                                />
                                            )}
                                        </span>
                                    </motion.div>
                                );
                            })}
                        </div>

                        {/* Status Footer + Deva */}
                        <div
                            className="space-y-2.5 border-t px-4 py-3"
                            style={{
                                backgroundColor: 'var(--code-header)',
                                borderColor: 'var(--code-border)',
                            }}
                        >
                            <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-2.5">
                                    <DevaCharacter state={isReady ? 'success' : 'thinking'} size="xs" />
                                    <div className="min-w-0">
                                        <AnimatePresence mode="wait">
                                            <motion.p
                                                key={stageIndex}
                                                initial={{ opacity: 0, y: 4 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -4 }}
                                                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                                                className="font-mono text-xs font-medium"
                                                style={{ color: isReady ? 'var(--code-success)' : 'var(--code-text)' }}
                                            >
                                                {stages[stageIndex]}
                                            </motion.p>
                                        </AnimatePresence>
                                        <p className="text-[11px]" style={{ color: 'var(--code-secondary)' }}>
                                            Daffa Hafisd Prabowo
                                        </p>
                                    </div>
                                </div>

                                <span className="font-mono text-[11px] font-semibold tabular-nums" style={{ color: 'var(--code-amber)' }}>
                                    {progressPct}%
                                </span>
                            </div>

                            <div className="h-1 w-full overflow-hidden rounded-full" style={{ backgroundColor: 'var(--code-bg)' }}>
                                <motion.div
                                    initial={{ scaleX: 0 }}
                                    animate={{ scaleX: 1 }}
                                    transition={{ duration: 3.05, ease: [0.22, 1, 0.36, 1] }}
                                    className="h-full w-full origin-left rounded-full transition-colors duration-300"
                                    style={{ backgroundColor: isReady ? 'var(--code-success)' : 'var(--code-accent)' }}
                                />
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

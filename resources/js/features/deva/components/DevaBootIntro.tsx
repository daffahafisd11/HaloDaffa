import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';
import { useLocale } from '@/hooks/useLocale';
import { useDeva } from '../hooks/useDeva';
import { PortfolioDestination } from '../types/deva';
import { DevaCharacter } from './DevaCharacter';

export function DevaBootIntro() {
    const { appLoading, introVisible, dismissIntro, navigateWithDeva } = useDeva();
    const { dict } = useLocale();
    const visible = !appLoading && introVisible;

    useEffect(() => {
        if (!visible) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                dismissIntro();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [visible, dismissIntro]);

    const handleChoice = (dest?: PortfolioDestination) => {
        dismissIntro();
        if (dest) {
            navigateWithDeva(dest);
        }
    };

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="deva-boot-title"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-[#252821]/30 p-4 backdrop-blur-xs"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.94, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 8 }}
                        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                        className="w-full max-w-md rounded-xl border p-6"
                        style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-strong)',
                            boxShadow: 'var(--shadow-panel)',
                        }}
                    >
                        <div className="mb-4 flex items-center justify-between">
                            <span
                                className="rounded px-2 py-0.5 font-mono text-xs"
                                style={{
                                    backgroundColor: 'var(--bg-panel)',
                                    color: 'var(--accent)',
                                }}
                            >
                                HaloDaffa // Deva
                            </span>
                            <button
                                type="button"
                                onClick={dismissIntro}
                                className="min-h-9 rounded-lg px-2.5 text-xs font-medium underline underline-offset-4"
                                style={{ color: 'var(--text-secondary)' }}
                            >
                                {dict.deva.bootSkip}
                            </button>
                        </div>

                        <div className="mb-5 flex items-center gap-4">
                            <DevaCharacter state="greeting" size="lg" />
                            <div>
                                <h2
                                    id="deva-boot-title"
                                    className="text-lg font-bold leading-snug"
                                    style={{ color: 'var(--text-primary)' }}
                                >
                                    {dict.deva.bootTitle}
                                </h2>
                                <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                                    {dict.deva.bootSubtitle}
                                </p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                            <button
                                type="button"
                                onClick={() => handleChoice()}
                                className="min-h-11 rounded-lg px-3 py-2 text-xs font-semibold"
                                style={{
                                    backgroundColor: 'var(--accent-solid)',
                                    color: 'var(--accent-solid-ink)',
                                }}
                            >
                                {dict.deva.bootExplore}
                            </button>
                            <button
                                type="button"
                                onClick={() => handleChoice('terminal')}
                                className="min-h-11 rounded-lg border px-3 py-2 text-xs font-semibold"
                                style={{
                                    backgroundColor: 'var(--bg-panel)',
                                    borderColor: 'var(--border-strong)',
                                    color: 'var(--text-primary)',
                                }}
                            >
                                {dict.deva.bootTerminal}
                            </button>
                            <button
                                type="button"
                                onClick={() => handleChoice('games')}
                                className="min-h-11 rounded-lg border px-3 py-2 text-xs font-semibold"
                                style={{
                                    backgroundColor: 'var(--bg-panel)',
                                    borderColor: 'var(--border-strong)',
                                    color: 'var(--text-primary)',
                                }}
                            >
                                {dict.deva.bootGames}
                            </button>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

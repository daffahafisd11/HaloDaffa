import { SlidersHorizontal, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLocale } from '@/hooks/useLocale';
import { useAudio } from './AudioContext';
import { AudioCategoryPreferences } from './types';

export function AudioControls() {
    const { prefs, unlocked, toggleEnabled, setVolume, toggleCategory, unlockAndTest, playSound } = useAudio();
    const { dict } = useLocale();
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);

    const categoryLabels: { key: keyof AudioCategoryPreferences; label: string }[] = [
        { key: 'ui', label: dict.audio.categories.ui },
        { key: 'deva', label: dict.audio.categories.deva },
        { key: 'terminal', label: dict.audio.categories.terminal },
        { key: 'terminalTyping', label: dict.audio.categories.terminalTyping },
        { key: 'games', label: dict.audio.categories.games },
    ];

    useEffect(() => {
        if (!open) return;

        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setOpen(false);
                playSound('modalClose');
            }
        };

        const onClickOutside = (e: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };

        window.addEventListener('keydown', onKeyDown);
        document.addEventListener('mousedown', onClickOutside);
        return () => {
            window.removeEventListener('keydown', onKeyDown);
            document.removeEventListener('mousedown', onClickOutside);
        };
    }, [open, playSound]);

    return (
        <div ref={containerRef} className="relative flex items-center gap-1">
            <button
                type="button"
                onClick={toggleEnabled}
                aria-label={prefs.enabled ? dict.audio.soundOff : dict.audio.soundOn}
                title={prefs.enabled ? dict.audio.soundOn : dict.audio.soundOff}
                aria-pressed={prefs.enabled}
                className="inline-flex h-9 w-9 items-center justify-center gap-1.5 rounded-lg text-xs font-medium transition-colors sm:h-10 sm:w-auto sm:min-w-10 sm:px-2.5"
                style={{
                    backgroundColor: 'var(--bg-panel)',
                    color: prefs.enabled ? 'var(--accent)' : 'var(--text-secondary)',
                }}
            >
                {prefs.enabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                <span className="sr-only 2xl:not-sr-only">
                    {prefs.enabled ? dict.audio.soundOn : dict.audio.soundOff}
                </span>
            </button>

            <button
                type="button"
                onClick={() => {
                    const next = !open;
                    setOpen(next);
                    playSound(next ? 'modalOpen' : 'modalClose');
                }}
                aria-label={dict.audio.settingsTitle}
                aria-expanded={open}
                className="hidden h-10 w-10 items-center justify-center rounded-lg text-xs transition-colors sm:inline-flex"
                style={{
                    backgroundColor: 'var(--bg-panel)',
                    color: 'var(--text-secondary)',
                }}
            >
                <SlidersHorizontal className="h-4 w-4" />
            </button>

            {open && (
                <div
                    role="dialog"
                    aria-label={dict.audio.settingsTitle}
                    className="fixed right-3 top-18 z-50 w-[min(18rem,calc(100vw-1.5rem))] rounded-xl border p-4 sm:absolute sm:right-0 sm:top-12 sm:w-72"
                    style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-strong)',
                        boxShadow: 'var(--shadow-panel)',
                    }}
                >
                    <div className="mb-3 flex items-center justify-between">
                        <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                            {dict.audio.settingsTitle}
                        </span>
                        <span
                            className="rounded px-2 py-0.5 font-mono text-[11px]"
                            style={{
                                backgroundColor: 'var(--bg-panel)',
                                color: unlocked ? 'var(--accent)' : 'var(--text-secondary)',
                            }}
                        >
                            {unlocked ? dict.audio.active : dict.audio.ready}
                        </span>
                    </div>

                    <div className="mb-4">
                        <div className="mb-1.5 flex items-center justify-between text-xs">
                            <label htmlFor="halodaffa-master-vol" style={{ color: 'var(--text-secondary)' }}>
                                {dict.audio.masterVolume}
                            </label>
                            <span className="font-mono" style={{ color: 'var(--text-primary)' }}>
                                {Math.round(prefs.volume * 100)}%
                            </span>
                        </div>
                        <input
                            id="halodaffa-master-vol"
                            type="range"
                            min={0}
                            max={100}
                            value={Math.round(prefs.volume * 100)}
                            onChange={(e) => setVolume(Number(e.target.value) / 100)}
                            className="h-2 w-full cursor-pointer accent-[#68765B]"
                        />
                    </div>

                    <div className="mb-4 space-y-2 border-t pt-3" style={{ borderColor: 'var(--border-subtle)' }}>
                        {categoryLabels.map((item) => (
                            <label
                                key={item.key}
                                className="flex cursor-pointer items-center justify-between py-1 text-xs"
                                style={{ color: 'var(--text-primary)' }}
                            >
                                <span>{item.label}</span>
                                <input
                                    type="checkbox"
                                    checked={prefs.categories[item.key]}
                                    onChange={() => toggleCategory(item.key)}
                                    className="h-4 w-4 rounded accent-[#68765B]"
                                />
                            </label>
                        ))}
                    </div>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={unlockAndTest}
                            className="min-h-10 flex-1 rounded-lg px-3 py-2 text-xs font-semibold transition-colors"
                            style={{
                                backgroundColor: 'var(--accent-solid)',
                                color: 'var(--accent-solid-ink)',
                            }}
                        >
                            {dict.audio.testSound}
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setOpen(false);
                                playSound('modalClose');
                            }}
                            className="min-h-10 rounded-lg border px-3 py-2 text-xs font-medium"
                            style={{
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--text-secondary)',
                            }}
                        >
                            {dict.nav.close}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

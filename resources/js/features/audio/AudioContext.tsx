import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { soundEngine } from './soundEngine';
import { AudioCategoryPreferences, AudioPreferences, SoundEffectId } from './types';

const STORAGE_KEY = 'halodaffa_audio_prefs';

const DEFAULT_PREFS: AudioPreferences = {
    enabled: true,
    volume: 0.45,
    categories: {
        ui: true,
        deva: true,
        terminal: true,
        terminalTyping: false,
        games: true,
    },
};

interface AudioContextValue {
    prefs: AudioPreferences;
    unlocked: boolean;
    playSound: (id: SoundEffectId) => void;
    playWhenUnlocked: (id: SoundEffectId) => void;
    setEnabled: (enabled: boolean) => void;
    toggleEnabled: () => void;
    setVolume: (volume: number) => void;
    toggleCategory: (category: keyof AudioCategoryPreferences) => void;
    unlockAndTest: () => void;
}

const AudioCtx = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: React.ReactNode }) {
    const [prefs, setPrefs] = useState<AudioPreferences>(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (!raw) return DEFAULT_PREFS;
            const parsed = JSON.parse(raw) as Partial<AudioPreferences>;
            return {
                enabled: typeof parsed.enabled === 'boolean' ? parsed.enabled : DEFAULT_PREFS.enabled,
                volume: typeof parsed.volume === 'number' ? Math.max(0, Math.min(1, parsed.volume)) : DEFAULT_PREFS.volume,
                categories: {
                    ...DEFAULT_PREFS.categories,
                    ...(parsed.categories ?? {}),
                },
            };
        } catch {
            return DEFAULT_PREFS;
        }
    });

    const [unlocked, setUnlocked] = useState(false);
    const prefsRef = useRef(prefs);
    const pendingSoundRef = useRef<SoundEffectId | null>(null);

    useEffect(() => {
        prefsRef.current = prefs;
    }, [prefs]);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
        } catch {
            // Storage unavailable; ignore safely.
        }
    }, [prefs]);

    // Unlock Web Audio only after an explicit user interaction (browser autoplay compliance).
    useEffect(() => {
        let unlocking = false;

        const removeListeners = () => {
            window.removeEventListener('pointerdown', unlock);
            window.removeEventListener('touchstart', unlock);
            window.removeEventListener('keydown', unlock);
            window.removeEventListener('click', unlock);
        };

        const unlock = () => {
            if (unlocking) return;
            unlocking = true;

            void soundEngine.unlockFromUserGesture().then((running) => {
                unlocking = false;
                if (running) {
                    setUnlocked(true);
                    removeListeners();
                    const queued = pendingSoundRef.current;
                    if (queued) {
                        pendingSoundRef.current = null;
                        soundEngine.play(queued, prefsRef.current);
                    }
                }
            });
        };

        window.addEventListener('pointerdown', unlock, { passive: true });
        window.addEventListener('touchstart', unlock, { passive: true });
        window.addEventListener('keydown', unlock, { passive: true });
        window.addEventListener('click', unlock, { passive: true });

        return () => {
            removeListeners();
        };
    }, []);

    const playSound = useCallback(
        (id: SoundEffectId) => {
            soundEngine.play(id, prefs);
        },
        [prefs]
    );

    const playWhenUnlocked = useCallback(
        (id: SoundEffectId) => {
            pendingSoundRef.current = id;
            void soundEngine.tryPlayImmediate(id, prefs).then((played) => {
                if (played) {
                    if (pendingSoundRef.current === id) {
                        pendingSoundRef.current = null;
                    }
                    if (soundEngine.isUnlocked()) {
                        setUnlocked(true);
                    }
                }
            });
        },
        [prefs]
    );

    const setEnabled = useCallback(
        (enabled: boolean) => {
            soundEngine.unlockFromUserGesture();
            setUnlocked(true);
            const nextPrefs: AudioPreferences = { ...prefs, enabled };
            setPrefs(nextPrefs);
            if (enabled) {
                soundEngine.play('notify', nextPrefs);
            }
        },
        [prefs]
    );

    const toggleEnabled = useCallback(() => {
        setEnabled(!prefs.enabled);
    }, [prefs.enabled, setEnabled]);

    const setVolume = useCallback((volume: number) => {
        soundEngine.unlockFromUserGesture();
        setUnlocked(true);
        const clamped = Math.max(0, Math.min(1, volume));
        setPrefs((prev) => ({ ...prev, volume: clamped }));
    }, []);

    const toggleCategory = useCallback((category: keyof AudioCategoryPreferences) => {
        soundEngine.unlockFromUserGesture();
        setUnlocked(true);
        setPrefs((prev) => ({
            ...prev,
            categories: {
                ...prev.categories,
                [category]: !prev.categories[category],
            },
        }));
    }, []);

    const unlockAndTest = useCallback(() => {
        soundEngine.unlockFromUserGesture();
        setUnlocked(true);
        soundEngine.play('devaAppear', { ...prefs, enabled: true });
    }, [prefs]);

    return (
        <AudioCtx.Provider
            value={{
                prefs,
                unlocked,
                playSound,
                playWhenUnlocked,
                setEnabled,
                toggleEnabled,
                setVolume,
                toggleCategory,
                unlockAndTest,
            }}
        >
            {children}
        </AudioCtx.Provider>
    );
}

export function useAudio(): AudioContextValue {
    const ctx = useContext(AudioCtx);
    if (!ctx) {
        throw new Error('useAudio must be used within AudioProvider');
    }
    return ctx;
}

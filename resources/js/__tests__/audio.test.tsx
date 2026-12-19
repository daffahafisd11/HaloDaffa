import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AudioProvider, useAudio } from '@/features/audio/AudioContext';
import { AudioControls } from '@/features/audio/AudioControls';
import { soundEngine } from '@/features/audio/soundEngine';

const originalAudioContext = window.AudioContext;

afterEach(() => {
    cleanup();
    localStorage.clear();
    vi.restoreAllMocks();
    window.AudioContext = originalAudioContext;
});

function BootSoundHarness({ autoTrigger }: { autoTrigger?: boolean }) {
    const { playWhenUnlocked, unlocked } = useAudio();
    return (
        <div>
            <span data-testid="audio-unlocked">{unlocked ? 'yes' : 'no'}</span>
            {autoTrigger && (
                <span
                    ref={(el) => {
                        if (el) {
                            playWhenUnlocked('bootReady');
                        }
                    }}
                />
            )}
            <button type="button" onClick={() => playWhenUnlocked('bootReady')}>
                trigger-boot
            </button>
        </div>
    );
}

describe('Audio System & Autoplay Compliance', () => {
    it('starts locked before user interaction and persists toggle in localStorage', () => {
        expect(soundEngine.isUnlocked()).toBe(false);

        render(
            <AudioProvider>
                <AudioControls />
            </AudioProvider>
        );

        const muteBtn = screen.getByRole('button', { name: /Suara Bisu/i });
        expect(muteBtn).toHaveAttribute('aria-pressed', 'true');

        fireEvent.click(muteBtn);

        expect(soundEngine.isUnlocked()).toBe(true);
        const saved = JSON.parse(localStorage.getItem('halodaffa_audio_prefs') ?? '{}');
        expect(saved.enabled).toBe(false);
    });

    it('queues bootReady chime until user gesture unlocks Web Audio and plays immediately once unlocked', async () => {
        const oscStarts = vi.fn();
        const mockCtx = {
            state: 'running' as AudioContextState,
            currentTime: 0,
            destination: {},
            resume: vi.fn().mockResolvedValue(undefined),
            createOscillator: vi.fn(() => ({
                type: 'sine',
                frequency: { setValueAtTime: vi.fn() },
                connect: vi.fn(),
                start: oscStarts,
                stop: vi.fn(),
            })),
            createBiquadFilter: vi.fn(() => ({
                type: 'lowpass',
                frequency: { setValueAtTime: vi.fn() },
                connect: vi.fn(),
            })),
            createGain: vi.fn(() => ({
                gain: {
                    setValueAtTime: vi.fn(),
                    exponentialRampToValueAtTime: vi.fn(),
                },
                connect: vi.fn(),
            })),
        };

        (window as unknown as { AudioContext: unknown }).AudioContext = function MockAudioContext() {
            return mockCtx;
        };
        // Reset internal singleton lock state for clean isolated verification
        (soundEngine as unknown as { unlocked: boolean; ctx: AudioContext | null }).unlocked = false;
        (soundEngine as unknown as { unlocked: boolean; ctx: AudioContext | null }).ctx = null;

        render(
            <AudioProvider>
                <BootSoundHarness autoTrigger />
            </AudioProvider>
        );

        // Pending bootReady must wait without playing until explicit user interaction
        expect(oscStarts).not.toHaveBeenCalled();

        // Simulate first user interaction (e.g. clicking Explore / clicking anywhere)
        fireEvent.pointerDown(window);

        await waitFor(() => {
            expect(screen.getByTestId('audio-unlocked')).toHaveTextContent('yes');
            expect(oscStarts).toHaveBeenCalledTimes(5);
        });
    });
});

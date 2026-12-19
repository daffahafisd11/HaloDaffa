import { AudioPreferences, SoundEffectId } from './types';

class HaloDaffaSoundEngine {
    private ctx: AudioContext | null = null;
    private unlocked = false;
    private lastPlayedAt: Partial<Record<SoundEffectId, number>> = {};

    private getOrCreateContext(): AudioContext | null {
        if (typeof window === 'undefined') return null;

        if (!this.ctx) {
            const AudioCtx =
                window.AudioContext ||
                (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
            if (!AudioCtx) return null;
            this.ctx = new AudioCtx();
        }

        return this.ctx;
    }

    private ensureContext(): AudioContext | null {
        if (!this.unlocked) return null;
        const ctx = this.getOrCreateContext();
        if (!ctx) return null;

        if (ctx.state === 'suspended') {
            ctx.resume().catch(() => {});
        }

        return ctx;
    }

    public async unlockFromUserGesture(): Promise<boolean> {
        if (typeof window === 'undefined') return false;
        this.unlocked = true;

        const ctx = this.getOrCreateContext();
        if (!ctx) return false;

        if (ctx.state === 'suspended') {
            try {
                await ctx.resume();
            } catch {
                return false;
            }
        }

        return ctx.state === 'running';
    }

    /**
     * Attempts to play an effect immediately (including right after loading ends).
     * Returns true if the browser permitted active audio playback, false if blocked by autoplay policy.
     */
    public async tryPlayImmediate(id: SoundEffectId, prefs: AudioPreferences): Promise<boolean> {
        if (!prefs.enabled || prefs.volume <= 0) return true;
        if (!this.isCategoryEnabled(id, prefs)) return true;

        // Avoid constructing or resuming AudioContext outside a user gesture unless already unlocked.
        if (!this.unlocked && !this.ctx) {
            return false;
        }

        const ctx = this.getOrCreateContext();
        if (!ctx) return false;

        if (ctx.state === 'suspended') {
            if (!this.unlocked) {
                return false;
            }
            try {
                await ctx.resume();
            } catch {
                return false;
            }
        }

        if (ctx.state !== 'running') {
            return false;
        }

        this.unlocked = true;
        this.playWithContext(id, prefs, ctx);
        return true;
    }

    public isUnlocked(): boolean {
        return this.unlocked;
    }

    private isCategoryEnabled(id: SoundEffectId, prefs: AudioPreferences): boolean {
        switch (id) {
            case 'bootReady':
                return prefs.categories.ui || prefs.categories.deva;
            case 'devaAppear':
            case 'devaRespond':
                return prefs.categories.deva;
            case 'terminalExec':
                return prefs.categories.terminal;
            case 'terminalType':
                return prefs.categories.terminal && prefs.categories.terminalTyping;
            case 'gameStart':
            case 'gameSuccess':
            case 'gameError':
                return prefs.categories.games;
            case 'navigate':
            case 'notify':
            case 'modalOpen':
            case 'modalClose':
                return prefs.categories.ui;
        }
    }

    public play(id: SoundEffectId, prefs: AudioPreferences): void {
        if (!prefs.enabled || prefs.volume <= 0) return;
        if (!this.isCategoryEnabled(id, prefs)) return;

        const ctx = this.ensureContext();
        if (!ctx) return;

        if (ctx.state === 'suspended') {
            void ctx
                .resume()
                .then(() => {
                    if (ctx.state === 'running') {
                        this.playWithContext(id, prefs, ctx);
                    }
                })
                .catch(() => {});
            return;
        }

        this.playWithContext(id, prefs, ctx);
    }

    private playWithContext(id: SoundEffectId, prefs: AudioPreferences, ctx: AudioContext): void {
        // Prevent rapid sound stacking when events fire close together.
        const nowMs = performance.now();
        const cooldown = id === 'terminalType' ? 35 : 80;
        const previous = this.lastPlayedAt[id] ?? 0;
        if (nowMs - previous < cooldown) return;
        this.lastPlayedAt[id] = nowMs;

        const gainScale = Math.max(0, Math.min(1, prefs.volume)) * 0.30;
        const t = ctx.currentTime + 0.01;

        switch (id) {
            case 'bootReady':
                // Warm futuristic Cmaj7 ascending welcome chime (audible, smooth & lush)
                this.tone(ctx, 261.63, t, 0.52, 'sine', gainScale * 0.36);
                this.tone(ctx, 523.25, t, 0.24, 'sine', gainScale * 0.68);
                this.tone(ctx, 659.25, t + 0.08, 0.26, 'sine', gainScale * 0.72);
                this.tone(ctx, 783.99, t + 0.16, 0.32, 'sine', gainScale * 0.78);
                this.tone(ctx, 987.77, t + 0.25, 0.48, 'sine', gainScale * 0.66);
                break;
            case 'devaAppear':
                this.tone(ctx, 523.25, t, 0.08, 'sine', gainScale * 0.7);
                this.tone(ctx, 659.25, t + 0.07, 0.11, 'sine', gainScale * 0.75);
                break;
            case 'devaRespond':
                this.tone(ctx, 587.33, t, 0.06, 'triangle', gainScale * 0.55);
                this.tone(ctx, 783.99, t + 0.055, 0.08, 'sine', gainScale * 0.45);
                break;
            case 'navigate':
                this.tone(ctx, 440, t, 0.045, 'sine', gainScale * 0.55);
                this.tone(ctx, 554.37, t + 0.04, 0.06, 'sine', gainScale * 0.5);
                break;
            case 'notify':
                this.tone(ctx, 698.46, t, 0.09, 'sine', gainScale * 0.55);
                break;
            case 'terminalExec':
                this.tone(ctx, 329.63, t, 0.04, 'triangle', gainScale * 0.5);
                this.tone(ctx, 493.88, t + 0.035, 0.05, 'sine', gainScale * 0.45);
                break;
            case 'terminalType':
                this.tone(ctx, 210, t, 0.018, 'triangle', gainScale * 0.18);
                break;
            case 'gameStart':
                this.tone(ctx, 392.0, t, 0.06, 'sine', gainScale * 0.6);
                this.tone(ctx, 493.88, t + 0.06, 0.06, 'sine', gainScale * 0.6);
                this.tone(ctx, 587.33, t + 0.12, 0.09, 'sine', gainScale * 0.65);
                break;
            case 'gameSuccess':
                this.tone(ctx, 523.25, t, 0.07, 'sine', gainScale * 0.65);
                this.tone(ctx, 659.25, t + 0.06, 0.07, 'sine', gainScale * 0.65);
                this.tone(ctx, 783.99, t + 0.12, 0.14, 'sine', gainScale * 0.7);
                break;
            case 'gameError':
                this.tone(ctx, 311.13, t, 0.08, 'triangle', gainScale * 0.55);
                this.tone(ctx, 233.08, t + 0.075, 0.12, 'sine', gainScale * 0.5);
                break;
            case 'modalOpen':
                this.sweep(ctx, 360, 520, t, 0.09, gainScale * 0.45);
                break;
            case 'modalClose':
                this.sweep(ctx, 480, 320, t, 0.08, gainScale * 0.4);
                break;
        }
    }

    private tone(
        ctx: AudioContext,
        freq: number,
        start: number,
        duration: number,
        type: OscillatorType,
        peakGain: number
    ): void {
        const osc = ctx.createOscillator();
        const filter = ctx.createBiquadFilter();
        const gain = ctx.createGain();

        osc.type = type;
        osc.frequency.setValueAtTime(freq, start);

        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2200, start);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peakGain), start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(start + duration + 0.01);
    }

    private sweep(
        ctx: AudioContext,
        fromFreq: number,
        toFreq: number,
        start: number,
        duration: number,
        peakGain: number
    ): void {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(fromFreq, start);
        osc.frequency.exponentialRampToValueAtTime(toFreq, start + duration);

        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peakGain), start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(start);
        osc.stop(start + duration + 0.01);
    }
}

export const soundEngine = new HaloDaffaSoundEngine();

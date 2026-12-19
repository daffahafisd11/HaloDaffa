import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AudioProvider } from '@/features/audio/AudioContext';
import { DevaAssistantPanel } from '@/features/deva/components/DevaAssistantPanel';
import { DevaLoadingScreen } from '@/features/deva/components/DevaLoadingScreen';
import { DEVA_BILINGUAL_COPY } from '@/features/deva/data/devaMessages';
import { DevaProvider, matchDevaIntent, resolveRouteKey } from '@/features/deva/hooks/useDeva';
import { setMockInertiaContext } from './setup';

afterEach(() => {
    cleanup();
    localStorage.clear();
    setMockInertiaContext({ locale: 'id', url: '/' });
});

describe('DEVA Intent & Route Resolution', () => {
    it('matches Indonesian and English keywords to correct destinations', () => {
        expect(matchDevaIntent('mau lihat proyek daffa')?.destination).toBe('projects');
        expect(matchDevaIntent('mana sertifikat nya')?.destination).toBe('certificates');
        expect(matchDevaIntent('buka terminal mode')?.destination).toBe('terminal');
        expect(matchDevaIntent('play mini games')?.destination).toBe('games');
        expect(matchDevaIntent('backend engineer')?.destination).toBe('projects');
        expect(matchDevaIntent('cuaca hari ini xyz')).toBeUndefined();
    });

    it('resolves route keys accurately', () => {
        expect(resolveRouteKey('/')).toBe('home');
        expect(resolveRouteKey('/projects')).toBe('projects');
        expect(resolveRouteKey('/projects/ranusa')).toBe('projectDetail');
        expect(resolveRouteKey('/terminal')).toBe('terminal');
        expect(resolveRouteKey('/workspace')).toBe('workspace');
        expect(resolveRouteKey('/games')).toBe('games');
    });
});

describe('DevaLoadingScreen', () => {
    it('renders Code Execution loading screen with Deva and allows skipping', () => {
        const onComplete = vi.fn();
        render(<DevaLoadingScreen visible={true} onComplete={onComplete} />);

        expect(screen.getByText(/HALODAFFA \/\/ DEVA/i)).toBeInTheDocument();
        expect(screen.getByText(/bootstrap\.ts/i)).toBeInTheDocument();
        expect(screen.getByText(/Menginisialisasi HaloDaffa/i)).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: /Lewati loading/i }));
        expect(onComplete).toHaveBeenCalledTimes(1);
    });
});

describe('DevaAssistantPanel Integration', () => {
    it('opens contextual panel, minimizes, and restores Deva', () => {
        render(
            <AudioProvider>
                <DevaProvider currentPathOverride="/projects">
                    <DevaAssistantPanel />
                </DevaProvider>
            </AudioProvider>
        );

        const trigger = screen.getByRole('button', { name: /Buka asisten Deva/i });
        fireEvent.click(trigger);

        expect(screen.getByRole('dialog', { name: /Pendamping HaloDaffa/i })).toBeInTheDocument();
        expect(screen.getByText(DEVA_BILINGUAL_COPY.id.contextual.projects)).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: /Sembunyikan Deva/i }));
        expect(screen.queryByRole('dialog', { name: /Pendamping HaloDaffa/i })).not.toBeInTheDocument();

        const restoreBtn = screen.getByRole('button', { name: /Tampilkan Deva/i });
        fireEvent.click(restoreBtn);
        expect(screen.getByRole('button', { name: /Buka asisten Deva/i })).toBeInTheDocument();
    });

    it('starts guided tour, advances steps, and navigates via override', () => {
        const navSpy = vi.fn();
        render(
            <AudioProvider>
                <DevaProvider currentPathOverride="/" onNavigateOverride={navSpy}>
                    <DevaAssistantPanel />
                </DevaProvider>
            </AudioProvider>
        );

        fireEvent.click(screen.getByRole('button', { name: /Buka asisten Deva/i }));
        fireEvent.click(screen.getByRole('button', { name: /Mulai Tur/i }));

        expect(screen.getByText(/Tur 1 \/ 4/i)).toBeInTheDocument();
        expect(navSpy).toHaveBeenCalledWith('/projects');

        fireEvent.click(screen.getByRole('button', { name: /Lanjut/i }));
        expect(screen.getByText(/Tur 2 \/ 4/i)).toBeInTheDocument();
        expect(navSpy).toHaveBeenCalledWith('/workspace');
    });

    it('supports contextual next guidance and disabling Deva cleanly', () => {
        render(
            <AudioProvider>
                <DevaProvider currentPathOverride="/workspace">
                    <DevaAssistantPanel />
                </DevaProvider>
            </AudioProvider>
        );

        fireEvent.click(screen.getByRole('button', { name: /Buka asisten Deva/i }));
        expect(screen.getByText(DEVA_BILINGUAL_COPY.id.contextual.workspace)).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: /Panduan Berikutnya/i }));
        expect(screen.getByText(/Saran panduan:/i)).toBeInTheDocument();

        fireEvent.click(screen.getByRole('button', { name: /Nonaktifkan Deva/i }));
        expect(localStorage.getItem('halodaffa_deva_disabled')).toBe('true');
        expect(screen.queryByRole('dialog', { name: /Pendamping HaloDaffa/i })).not.toBeInTheDocument();
    });
});

import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { AudioProvider } from '@/features/audio/AudioContext';
import { DEVA_BILINGUAL_COPY } from '@/features/deva/data/devaMessages';
import { DevaProvider } from '@/features/deva/hooks/useDeva';
import Terminal from '@/Pages/Public/Terminal';
import { setMockInertiaContext } from './setup';

afterEach(() => {
    cleanup();
    localStorage.clear();
    setMockInertiaContext({ locale: 'id', url: '/terminal' });
});

const sampleTerminalData = {
    profile: {
        id: 1,
        brand_name: 'HaloDaffa',
        owner_name: 'Daffa Hafisd Prabowo',
        handle: 'daffa',
        avatar_path: '/images/profile-slot.svg',
        location: 'Indonesia',
        role_id: 'Pengembang Backend & Full-Stack',
        role_en: 'Backend & Full-Stack Developer',
        headline_id: 'Membangun sistem andal.',
        headline_en: 'Building reliable systems.',
        summary_id: 'Ringkasan',
        summary_en: 'Summary',
        bio_id: 'Bio ID',
        bio_en: 'Bio EN',
        backend_focus_id: 'Backend Focus ID',
        backend_focus_en: 'Backend Focus EN',
        fullstack_interest_id: 'Fullstack ID',
        fullstack_interest_en: 'Fullstack EN',
        thinking_style_id: 'Thinking ID',
        thinking_style_en: 'Thinking EN',
        currently_learning: ['PostgreSQL Tuning'],
        career_goal_id: 'Career ID',
        career_goal_en: 'Career EN',
        workstation_profile: {},
    },
    skillCategories: [],
    projects: [
        {
            slug: 'ranusa',
            title_id: 'RANUSA',
            title_en: 'RANUSA',
            category: 'fullstack',
            status_id: 'Selesai',
            status_en: 'Completed',
            tech_stack: ['Laravel', 'PostgreSQL'],
            year: '2026',
        },
    ],
    certificates: [],
    experiences: [],
    socialLinks: [],
};

describe('Terminal & DEVA CLI Integration', () => {
    it('handles deva hello, deva guide, help, projects, and unknown commands safely', () => {
        const navSpy = vi.fn();
        render(
            <AudioProvider>
                <DevaProvider currentPathOverride="/terminal" onNavigateOverride={navSpy}>
                    <Terminal
                        seo={{ title: 'Terminal', description: 'Terminal', canonical: 'http://localhost/terminal' }}
                        terminalData={sampleTerminalData}
                    />
                </DevaProvider>
            </AudioProvider>
        );

        const input = screen.getByLabelText(/visitor@halodaffa/i);

        fireEvent.change(input, { target: { value: 'deva hello' } });
        fireEvent.submit(input.closest('form')!);
        expect(screen.getByText(`"${DEVA_BILINGUAL_COPY.id.terminalHello}"`)).toBeInTheDocument();

        fireEvent.change(input, { target: { value: 'deva guide' } });
        fireEvent.submit(input.closest('form')!);
        expect(screen.getByText(`"${DEVA_BILINGUAL_COPY.id.terminalGuide}"`)).toBeInTheDocument();

        fireEvent.change(input, { target: { value: 'projects' } });
        fireEvent.submit(input.closest('form')!);
        expect(screen.getByText(/RANUSA/i)).toBeInTheDocument();

        fireEvent.change(input, { target: { value: 'perintah_ngaco' } });
        fireEvent.submit(input.closest('form')!);
        expect(screen.getByText(/Perintah tidak dikenali/i)).toBeInTheDocument();

        fireEvent.change(input, { target: { value: 'deva projects' } });
        fireEvent.submit(input.closest('form')!);
        expect(navSpy).toHaveBeenCalledWith('/projects');
    });
});

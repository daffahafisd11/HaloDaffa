import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { AudioProvider } from '@/features/audio/AudioContext';
import { DevaProvider } from '@/features/deva/hooks/useDeva';
import About from '@/Pages/Public/About';
import Contact from '@/Pages/Public/Contact';
import Games from '@/Pages/Public/Games';
import Home from '@/Pages/Public/Home';
import { setMockInertiaContext } from './setup';

afterEach(() => {
    cleanup();
    localStorage.clear();
    setMockInertiaContext({ locale: 'id', url: '/' });
});

describe('Games, Contact & About JSON Viewer', () => {
    it('switches across all 4 mini-games in Indonesian and English', () => {
        render(
            <AudioProvider>
                <DevaProvider currentPathOverride="/games">
                    <Games seo={{ title: 'Mini Games', description: 'Games', canonical: 'http://localhost/games' }} />
                </DevaProvider>
            </AudioProvider>
        );

        expect(screen.getByText(/Snake Klasik/i)).toBeInTheDocument();

        fireEvent.click(screen.getByRole('tab', { name: /Ketik Kode/i }));
        expect(screen.getByText(/Tantangan Ketik Kode/i)).toBeInTheDocument();

        fireEvent.click(screen.getByRole('tab', { name: /Puzzle Terminal/i }));
        expect(screen.getByText(/Puzzle Terminal Linux/i)).toBeInTheDocument();

        fireEvent.click(screen.getByRole('tab', { name: /Memory Match/i }));
        expect(screen.getByText(/Memory Match/i, { selector: 'h2' })).toBeInTheDocument();
    });

    it('validates Contact fields inline before submitting', () => {
        render(
            <AudioProvider>
                <DevaProvider currentPathOverride="/contact">
                    <Contact
                        seo={{ title: 'Kontak', description: 'Contact', canonical: 'http://localhost/contact' }}
                        socialLinks={[]}
                    />
                </DevaProvider>
            </AudioProvider>
        );

        fireEvent.click(screen.getByRole('button', { name: /Kirim Pesan/i }));

        expect(screen.getByText('Nama wajib diisi.')).toBeInTheDocument();
        expect(screen.getByText('Email wajib diisi.')).toBeInTheDocument();
        expect(screen.getByText('Subjek wajib diisi.')).toBeInTheDocument();
        expect(screen.getByText('Pesan wajib diisi.')).toBeInTheDocument();
    });

    it('renders About page with structured JSON profile viewer and copy control', () => {
        render(
            <AudioProvider>
                <DevaProvider currentPathOverride="/about">
                    <About
                        seo={{ title: 'Tentang', description: 'About', canonical: 'http://localhost/about' }}
                        profile={{
                            id: 1,
                            brand_name: 'HaloDaffa',
                            owner_name: 'Daffa Hafisd Prabowo',
                            handle: 'daffa',
                            avatar_path: '/images/profile-slot.svg',
                            location: 'Indonesia',
                            role_id: 'Pengembang Backend & Full-Stack',
                            role_en: 'Backend & Full-Stack Developer',
                            headline_id: 'Headline',
                            headline_en: 'Headline EN',
                            summary_id: 'Ringkasan Daffa',
                            summary_en: 'Summary EN',
                            bio_id: 'Bio ID',
                            bio_en: 'Bio EN',
                            backend_focus_id: 'Arsitektur Backend',
                            backend_focus_en: 'Backend Architecture',
                            fullstack_interest_id: 'Integrasi Inertia',
                            fullstack_interest_en: 'Inertia Integration',
                            thinking_style_id: 'Terstruktur',
                            thinking_style_en: 'Structured',
                            currently_learning: ['PostgreSQL Indexing'],
                            career_goal_id: 'Production engineer',
                            career_goal_en: 'Production engineer',
                            workstation_profile: { os: 'Linux / Windows WSL' },
                        }}
                        skillCategories={[]}
                    />
                </DevaProvider>
            </AudioProvider>
        );

        expect(screen.getByText(/Representasi Data JSON/i)).toBeInTheDocument();
        expect(screen.getByText(/Daffa Hafisd Prabowo/i, { selector: 'h1' })).toBeInTheDocument();
        expect(screen.getByText(/"owner"/)).toBeInTheDocument();
        expect(screen.getByRole('button', { name: /Salin JSON/i })).toBeInTheDocument();
    });

    it('renders Hero with animated bio code card and primary CTAs', () => {
        render(
            <AudioProvider>
                <DevaProvider currentPathOverride="/">
                    <Home
                        seo={{ title: 'HaloDaffa', description: 'Portfolio', canonical: 'http://localhost/' }}
                        profile={{
                            id: 1,
                            brand_name: 'HaloDaffa',
                            owner_name: 'Daffa Hafisd Prabowo',
                            handle: 'daffa',
                            avatar_path: '/images/profile-slot.svg',
                            location: 'Indonesia',
                            role_id: 'Pengembang Backend & Full-Stack',
                            role_en: 'Backend & Full-Stack Developer',
                            headline_id: 'Membangun sistem andal melalui rekayasa terstruktur.',
                            headline_en: 'Building reliable systems through thoughtful engineering.',
                            summary_id: 'Ringkasan hero',
                            summary_en: 'Hero summary',
                            bio_id: 'Bio ID',
                            bio_en: 'Bio EN',
                            backend_focus_id: 'Backend',
                            backend_focus_en: 'Backend',
                            fullstack_interest_id: 'Fullstack',
                            fullstack_interest_en: 'Fullstack',
                            thinking_style_id: 'Thinking',
                            thinking_style_en: 'Thinking',
                            currently_learning: ['PostgreSQL Indexing'],
                            career_goal_id: 'Goal',
                            career_goal_en: 'Goal',
                            workstation_profile: {},
                        }}
                        skillCategories={[]}
                        projects={[]}
                        certificates={[]}
                        experiences={[]}
                    />
                </DevaProvider>
            </AudioProvider>
        );

        expect(screen.getAllByText(/Daffa Hafisd Prabowo/i).length).toBeGreaterThanOrEqual(2);
        expect(screen.getByText(/daffa\.profile\.ts/i)).toBeInTheDocument();
        expect(screen.getByText(/developerBio/i)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /Lihat Proyek/i })).toHaveAttribute('href', '/projects');
        expect(screen.getAllByRole('link', { name: /Hubungi Saya/i }).length).toBeGreaterThanOrEqual(1);
    });
});

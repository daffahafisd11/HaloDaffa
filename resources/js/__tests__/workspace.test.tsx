import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { PublicLayout } from '@/components/PublicLayout';
import Workspace from '@/Pages/Public/Workspace';
import { setMockInertiaContext } from './setup';

afterEach(() => {
    cleanup();
    localStorage.clear();
    setMockInertiaContext({ locale: 'id', url: '/' });
});

describe('Portfolio vs VS Code-Inspired Workspace Separation', () => {
    it('keeps standard portfolio pages clean without IDE Explorer/Status Bar chrome', () => {
        const { container } = render(
            <PublicLayout>
                <div data-testid="clean-home">Homepage Content</div>
            </PublicLayout>
        );

        expect(screen.getByTestId('clean-home')).toBeInTheDocument();
        expect(screen.getByRole('navigation', { name: 'Primary navigation' })).toBeInTheDocument();
        expect(screen.queryByLabelText('Workspace activity bar')).not.toBeInTheDocument();
        expect(screen.getAllByRole('link', { name: /Workspace/i }).length).toBeGreaterThanOrEqual(1);
        expect(container.querySelectorAll('.floating-number-token').length).toBe(24);
    });

    it('renders VS Code-inspired Workspace on /workspace with Explorer, Tabs, Breadcrumbs, Integrated Terminal, and Status Bar', () => {
        setMockInertiaContext({ locale: 'id', url: '/workspace' });

        const { container } = render(
            <PublicLayout>
                <Workspace
                    seo={{ title: 'Workspace', description: 'Workspace', canonical: 'http://localhost/workspace' }}
                    profile={null}
                    skillCategories={[]}
                    projects={[
                        {
                            id: 1,
                            slug: 'ranusa',
                            title_id: 'RANUSA',
                            title_en: 'RANUSA',
                            category: 'fullstack',
                            status_id: 'Aktif',
                            status_en: 'Active',
                            short_description_id: 'Deskripsi RANUSA',
                            short_description_en: 'RANUSA description',
                            full_description_id: 'Full ID',
                            full_description_en: 'Full EN',
                            problem_statement_id: 'Problem ID',
                            problem_statement_en: 'Problem EN',
                            objectives_id: [],
                            objectives_en: [],
                            features_id: [],
                            features_en: [],
                            architecture_overview_id: 'Arch ID',
                            architecture_overview_en: 'Arch EN',
                            database_overview_id: null,
                            database_overview_en: null,
                            challenges_id: null,
                            challenges_en: null,
                            solutions_id: null,
                            solutions_en: null,
                            tech_stack: ['Laravel'],
                            cover_image: null,
                            repository_url: null,
                            live_demo_url: null,
                            year: '2026',
                            is_featured: true,
                            is_published: true,
                            sort_order: 1,
                        },
                    ]}
                    certificates={[]}
                    experiences={[]}
                    socialLinks={[]}
                />
            </PublicLayout>
        );

        expect(screen.getAllByText('HALODAFFA').length).toBeGreaterThanOrEqual(1);
        expect(screen.getByLabelText('Workspace activity bar')).toBeInTheDocument();
        expect(screen.getByLabelText('Workspace status bar')).toBeInTheDocument();
        const ranusaBtns = screen.getAllByRole('button', { name: /ranusa\.md/i });
        expect(ranusaBtns.length).toBeGreaterThanOrEqual(1);

        // Switch active workspace tab by clicking explorer file
        fireEvent.click(ranusaBtns[0]);
        expect(screen.getAllByText(/projects\/ranusa\.md/i).length).toBeGreaterThanOrEqual(1);

        // Open integrated terminal drawer
        const terminalBtns = screen.getAllByRole('button', { name: /Terminal Terintegrasi/i });
        fireEvent.click(terminalBtns[0]);
        expect(screen.getByLabelText(/Interactive terminal session/i)).toBeInTheDocument();
        expect(container.querySelectorAll('.floating-number-token').length).toBe(0);
    });
});

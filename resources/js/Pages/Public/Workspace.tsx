import { Link, useForm } from '@inertiajs/react';
import { ArrowRight, ExternalLink, GitBranch, Maximize2 } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { FormErrorsAlert } from '@/components/FormErrorsAlert';
import { ImageLightbox } from '@/components/ImageLightbox';
import { JsonProfileViewer } from '@/components/JsonProfileViewer';
import { PublicLayout } from '@/components/PublicLayout';
import { SeoHead } from '@/components/SeoHead';
import { WorkspaceShell } from '@/components/WorkspaceShell';
import { useAudio } from '@/features/audio/AudioContext';
import { useLocale } from '@/hooks/useLocale';
import {
    CertificateRecord,
    ExperienceRecord,
    ProfileRecord,
    ProjectRecord,
    SeoMeta,
    SkillCategoryRecord,
} from '@/types/portfolio';

interface WorkspacePageProps {
    seo: SeoMeta;
    profile: ProfileRecord | null;
    skillCategories: SkillCategoryRecord[];
    projects: ProjectRecord[];
    certificates: CertificateRecord[];
    experiences: ExperienceRecord[];
    socialLinks: Array<{ id: number; platform: string; label: string; url: string; icon: string }>;
}

export default function Workspace({
    seo,
    profile,
    skillCategories,
    projects,
    certificates,
    experiences,
    socialLinks,
}: WorkspacePageProps) {
    const { locale, dict, pick, flash } = useLocale();
    const { playSound } = useAudio();

    const [activePath, setActivePath] = useState<string>('/');
    const [certCategory, setCertCategory] = useState<string>('all');
    const [showSkillsJson, setShowSkillsJson] = useState<boolean>(false);
    const [lightbox, setLightbox] = useState<{ src: string; alt: string; caption?: string } | null>(null);

    const contactForm = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
        website: '',
    });

    const jsonAboutData = useMemo(() => {
        if (!profile) return {};
        return {
            brand: profile.brand_name,
            owner: profile.owner_name,
            handle: profile.handle,
            role: pick(profile.role_id, profile.role_en),
            location: profile.location,
            focus: {
                backend: pick(profile.backend_focus_id, profile.backend_focus_en),
                fullstack: pick(profile.fullstack_interest_id, profile.fullstack_interest_en),
            },
            currentlyLearning: profile.currently_learning ?? [],
            careerGoal: pick(profile.career_goal_id, profile.career_goal_en),
        };
    }, [pick, profile]);

    const jsonSkillsData = useMemo(
        () =>
            Object.fromEntries(
                skillCategories.map((cat) => [
                    pick(cat.name_id, cat.name_en),
                    cat.skills.map((s) => ({
                        name: s.name,
                        note: pick(s.description_id, s.description_en),
                    })),
                ])
            ),
        [pick, skillCategories]
    );

    const certCategories = useMemo(
        () => ['all', ...Array.from(new Set(certificates.map((c) => c.category)))],
        [certificates]
    );

    const filteredCerts = useMemo(
        () => (certCategory === 'all' ? certificates : certificates.filter((c) => c.category === certCategory)),
        [certCategory, certificates]
    );

    const renderPathContent = (path: string): React.ReactNode => {
        if (path === '/') {
            return (
                <div className="space-y-10">
                    {/* Subtle Dark Syntax-Highlighted Header Banner */}
                    <div
                        className="rounded-lg border px-4 py-3 font-mono text-xs"
                        style={{
                            backgroundColor: 'var(--code-bg)',
                            borderColor: 'var(--code-border)',
                        }}
                    >
                        <span style={{ color: 'var(--syn-comment)' }}>
                            // README.md — {profile?.brand_name ?? 'HaloDaffa'} Developer Workspace
                        </span>
                        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                            <span>
                                <span style={{ color: 'var(--syn-keyword)' }}>const </span>
                                <span style={{ color: 'var(--syn-variable)' }}>owner</span>
                                <span style={{ color: 'var(--code-muted)' }}> = </span>
                                <span style={{ color: 'var(--syn-string)' }}>
                                    "{profile?.owner_name ?? 'Daffa Hafisd Prabowo'}"
                                </span>
                            </span>
                            <span>
                                <span style={{ color: 'var(--syn-keyword)' }}>const </span>
                                <span style={{ color: 'var(--syn-variable)' }}>focus</span>
                                <span style={{ color: 'var(--code-muted)' }}> = </span>
                                <span style={{ color: 'var(--syn-string)' }}>"Backend & Full-Stack"</span>
                            </span>
                        </div>
                    </div>

                    <section className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                        <div className="space-y-4 lg:col-span-7">
                            <p className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                                {profile?.owner_name ?? 'Daffa Hafisd Prabowo'} / {pick(profile?.role_id, profile?.role_en)}
                            </p>
                            <h1 className="text-2xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
                                {pick(profile?.headline_id, profile?.headline_en, 'HaloDaffa')}
                            </h1>
                            <p className="text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                                {pick(profile?.summary_id, profile?.summary_en)}
                            </p>

                            <div className="flex flex-wrap gap-2.5 pt-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        playSound('navigate');
                                        setActivePath('/projects');
                                    }}
                                    className="inline-flex min-h-10 items-center gap-2 rounded-lg px-4 text-xs font-semibold sm:text-sm"
                                    style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-solid-ink)' }}
                                >
                                    <span>{dict.home.ctaProjects}</span>
                                    <ArrowRight className="h-4 w-4" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        playSound('navigate');
                                        setActivePath('/about');
                                    }}
                                    className="inline-flex min-h-10 items-center rounded-lg border px-4 font-mono text-xs font-semibold"
                                    style={{
                                        backgroundColor: 'var(--bg-surface)',
                                        borderColor: 'var(--border-subtle)',
                                        color: 'var(--text-primary)',
                                    }}
                                >
                                    about.md
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        playSound('navigate');
                                        setActivePath('/skills');
                                    }}
                                    className="inline-flex min-h-10 items-center rounded-lg border px-4 font-mono text-xs font-semibold"
                                    style={{
                                        backgroundColor: 'var(--bg-surface)',
                                        borderColor: 'var(--border-subtle)',
                                        color: 'var(--accent-amber)',
                                    }}
                                >
                                    skills.json
                                </button>
                            </div>
                        </div>

                        <div className="hidden justify-center lg:col-span-5 lg:flex">
                            <div
                                className="w-full max-w-sm overflow-hidden rounded-xl border p-2"
                                style={{
                                    backgroundColor: 'var(--bg-surface)',
                                    borderColor: 'var(--border-subtle)',
                                }}
                            >
                                <img
                                    src="/images/hero-workstation-light.jpg"
                                    alt="HaloDaffa Developer Workstation"
                                    className="aspect-[16/10] w-full rounded-lg object-cover"
                                />
                            </div>
                        </div>
                    </section>

                    <section className="border-t pt-8" style={{ borderColor: 'var(--border-subtle)' }}>
                        <h2 className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                            {dict.home.projectsSectionTitle}
                        </h2>
                        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                            {projects.slice(0, 3).map((proj) => (
                                <button
                                    key={proj.id}
                                    type="button"
                                    onClick={() => {
                                        playSound('navigate');
                                        setActivePath(`/projects/${proj.slug}`);
                                    }}
                                    className="rounded-xl border p-4 text-left transition-colors hover:border-[var(--accent)]"
                                    style={{
                                        backgroundColor: 'var(--bg-surface)',
                                        borderColor: 'var(--border-subtle)',
                                    }}
                                >
                                    <p className="font-mono text-[11px]" style={{ color: 'var(--accent-amber)' }}>
                                        projects/{proj.slug}.md
                                    </p>
                                    <h3 className="mt-1.5 text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                                        {pick(proj.title_id, proj.title_en)}
                                    </h3>
                                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                        {pick(proj.short_description_id, proj.short_description_en)}
                                    </p>
                                </button>
                            ))}
                        </div>
                    </section>
                </div>
            );
        }

        if (path === '/about') {
            return (
                <div className="space-y-8">
                    <header>
                        <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                            // about.md
                        </p>
                        <h1 className="mt-1 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
                            {profile?.owner_name ?? 'Daffa Hafisd Prabowo'}
                        </h1>
                        <p className="mt-1 text-sm" style={{ color: 'var(--accent-amber)' }}>
                            {pick(profile?.role_id, profile?.role_en)}
                        </p>
                    </header>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                        <div className="space-y-5 lg:col-span-6">
                            <div>
                                <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                                    {dict.about.summaryHeading}
                                </h2>
                                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                    {pick(profile?.bio_id, profile?.bio_en)}
                                </p>
                            </div>
                            <div className="border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                                <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                                    {dict.about.backendHeading}
                                </h2>
                                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                    {pick(profile?.backend_focus_id, profile?.backend_focus_en)}
                                </p>
                            </div>
                            <div className="border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                                <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                                    {dict.about.thinkingHeading}
                                </h2>
                                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                    {pick(profile?.thinking_style_id, profile?.thinking_style_en)}
                                </p>
                            </div>
                        </div>

                        <div className="lg:col-span-6">
                            <JsonProfileViewer
                                title={dict.about.jsonHeading}
                                subtitle={dict.about.jsonSubheading}
                                copyLabel={dict.about.copyJson}
                                copiedLabel={dict.common.copied}
                                data={jsonAboutData}
                            />
                        </div>
                    </div>
                </div>
            );
        }

        if (path === '/skills') {
            return (
                <div className="space-y-8">
                    <header className="flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                                // skills.json
                            </p>
                            <h1 className="mt-1 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
                                {dict.skills.title}
                            </h1>
                        </div>
                        <button
                            type="button"
                            onClick={() => setShowSkillsJson((v) => !v)}
                            className="min-h-9 rounded-md border px-3 font-mono text-xs font-semibold"
                            style={{
                                backgroundColor: showSkillsJson ? 'var(--accent-muted)' : 'var(--bg-surface)',
                                borderColor: 'var(--border-subtle)',
                                color: showSkillsJson ? 'var(--accent)' : 'var(--text-primary)',
                            }}
                        >
                            {showSkillsJson ? 'UI View' : 'JSON View'}
                        </button>
                    </header>

                    {showSkillsJson ? (
                        <JsonProfileViewer
                            title="skills.json"
                            subtitle={dict.skills.subtitle}
                            copyLabel={dict.common.copy}
                            copiedLabel={dict.common.copied}
                            data={jsonSkillsData}
                        />
                    ) : (
                        <div className="space-y-8">
                            {skillCategories.map((cat) => (
                                <section
                                    key={cat.id}
                                    className="grid grid-cols-1 gap-4 border-t pt-6 lg:grid-cols-12"
                                    style={{ borderColor: 'var(--border-subtle)' }}
                                >
                                    <h2 className="font-mono text-sm font-bold lg:col-span-4" style={{ color: 'var(--accent)' }}>
                                        {pick(cat.name_id, cat.name_en)}
                                    </h2>
                                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
                                        {cat.skills.map((skill) => (
                                            <div
                                                key={skill.id}
                                                className="rounded-lg border p-3.5"
                                                style={{
                                                    backgroundColor: 'var(--bg-surface)',
                                                    borderColor: 'var(--border-subtle)',
                                                }}
                                            >
                                                <div className="flex items-center justify-between gap-2">
                                                    <h3 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                                                        {skill.name}
                                                    </h3>
                                                    {(skill.proficiency_label_id || skill.proficiency_label_en) && (
                                                        <span className="font-mono text-[11px]" style={{ color: 'var(--accent-amber)' }}>
                                                            {pick(skill.proficiency_label_id, skill.proficiency_label_en)}
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="mt-1.5 text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                                    {pick(skill.description_id, skill.description_en)}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </section>
                            ))}
                        </div>
                    )}
                </div>
            );
        }

        if (path === '/projects') {
            return (
                <div className="space-y-8">
                    <header>
                        <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                            // projects/index.md
                        </p>
                        <h1 className="mt-1 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
                            {dict.projects.title}
                        </h1>
                        <p className="mt-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                            {dict.projects.subtitle}
                        </p>
                    </header>

                    <div className="divide-y border-t border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                        {projects.map((project) => (
                            <article
                                key={project.id}
                                className="flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-center"
                                style={{ borderColor: 'var(--border-subtle)' }}
                            >
                                <div className="max-w-2xl">
                                    <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                                        <span style={{ color: 'var(--accent)' }}>{project.category}</span>
                                        <span style={{ color: 'var(--accent-amber)' }}>{project.year}</span>
                                        <span style={{ color: 'var(--text-muted)' }}>
                                            {pick(project.status_id, project.status_en)}
                                        </span>
                                    </div>
                                    <h2 className="mt-1 text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                                        {pick(project.title_id, project.title_en)}
                                    </h2>
                                    <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                        {pick(project.short_description_id, project.short_description_en)}
                                    </p>
                                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                                        {(project.tech_stack ?? []).map((t) => (
                                            <span
                                                key={t}
                                                className="rounded px-2 py-0.5 font-mono text-[11px]"
                                                style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-primary)' }}
                                            >
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        playSound('navigate');
                                        setActivePath(`/projects/${project.slug}`);
                                    }}
                                    className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-lg px-4 font-mono text-xs font-semibold"
                                    style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-solid-ink)' }}
                                >
                                    <span>{project.slug}.md</span>
                                    <ArrowRight className="h-3.5 w-3.5" />
                                </button>
                            </article>
                        ))}
                    </div>
                </div>
            );
        }

        if (path.startsWith('/projects/')) {
            const slug = path.replace('/projects/', '');
            const project = projects.find((p) => p.slug === slug) ?? projects[0];
            if (!project) return null;

            const objectives = (locale === 'en' ? project.objectives_en : project.objectives_id) ?? [];
            const features = (locale === 'en' ? project.features_en : project.features_id) ?? [];
            const d = dict.projects.detail;

            return (
                <article className="space-y-8">
                    <header className="grid grid-cols-1 items-center gap-6 border-b pb-6 lg:grid-cols-12" style={{ borderColor: 'var(--border-subtle)' }}>
                        <div className="lg:col-span-7">
                            <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-xs">
                                <span style={{ color: 'var(--accent)' }}>projects/{project.slug}.md</span>
                                <span style={{ color: 'var(--accent-amber)' }}>{project.year}</span>
                                <span style={{ color: 'var(--text-secondary)' }}>
                                    {pick(project.status_id, project.status_en)}
                                </span>
                            </div>
                            <h1 className="text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
                                {pick(project.title_id, project.title_en)}
                            </h1>
                            <p className="mt-2.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                {pick(project.full_description_id, project.full_description_en)}
                            </p>
                        </div>
                        {project.cover_image && (
                            <div className="lg:col-span-5">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setLightbox({
                                            src: project.cover_image!,
                                            alt: pick(project.title_id, project.title_en),
                                        })
                                    }
                                    className="block w-full overflow-hidden rounded-lg border"
                                    style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-inset)' }}
                                >
                                    <img
                                        src={project.cover_image}
                                        alt={pick(project.title_id, project.title_en)}
                                        className="aspect-[16/10] w-full object-cover"
                                    />
                                </button>
                            </div>
                        )}
                    </header>

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                        <div className="space-y-6 lg:col-span-8">
                            <div>
                                <h2 className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                                    {d.problem}
                                </h2>
                                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                    {pick(project.problem_statement_id, project.problem_statement_en)}
                                </p>
                            </div>
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                                <div>
                                    <h2 className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                                        {d.objectives}
                                    </h2>
                                    <ul className="mt-2 space-y-1.5 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                                        {objectives.map((o) => (
                                            <li key={o}>• {o}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h2 className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                                        {d.features}
                                    </h2>
                                    <ul className="mt-2 space-y-1.5 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                                        {features.map((f) => (
                                            <li key={f}>&gt; {f}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                            <div>
                                <h2 className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                                    {d.architecture}
                                </h2>
                                <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                    {pick(project.architecture_overview_id, project.architecture_overview_en)}
                                </p>
                            </div>
                        </div>

                        <aside className="space-y-5 border-t pt-5 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0" style={{ borderColor: 'var(--border-subtle)' }}>
                            <div>
                                <h2 className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--accent-amber)' }}>
                                    {d.stack}
                                </h2>
                                <div className="mt-2 flex flex-wrap gap-1.5">
                                    {(project.tech_stack ?? []).map((t) => (
                                        <span
                                            key={t}
                                            className="rounded px-2 py-0.5 font-mono text-xs"
                                            style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-primary)' }}
                                        >
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-3 border-t pt-4 font-mono text-xs" style={{ borderColor: 'var(--border-subtle)' }}>
                                <div>
                                    <p style={{ color: 'var(--text-secondary)' }}>{d.repository}:</p>
                                    {project.repository_url ? (
                                        <a
                                            href={project.repository_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1.5 underline"
                                            style={{ color: 'var(--accent)' }}
                                        >
                                            <GitBranch className="h-3.5 w-3.5" />
                                            <span>GitHub</span>
                                        </a>
                                    ) : (
                                        <p style={{ color: 'var(--text-muted)' }}>{d.notAvailable}</p>
                                    )}
                                </div>
                                <div>
                                    <p style={{ color: 'var(--text-secondary)' }}>{d.liveDemo}:</p>
                                    {project.live_demo_url ? (
                                        <a
                                            href={project.live_demo_url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="inline-flex items-center gap-1.5 underline"
                                            style={{ color: 'var(--accent)' }}
                                        >
                                            <ExternalLink className="h-3.5 w-3.5" />
                                            <span>Demo</span>
                                        </a>
                                    ) : (
                                        <p style={{ color: 'var(--text-muted)' }}>{d.notAvailable}</p>
                                    )}
                                </div>
                            </div>
                        </aside>
                    </div>
                </article>
            );
        }

        if (path === '/certificates') {
            return (
                <div className="space-y-6">
                    <header>
                        <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                            // certificates/gallery.md
                        </p>
                        <h1 className="mt-1 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
                            {dict.certificates.title}
                        </h1>
                    </header>

                    <div className="flex flex-wrap gap-2">
                        {certCategories.map((cat) => (
                            <button
                                key={cat}
                                type="button"
                                onClick={() => setCertCategory(cat)}
                                className="min-h-9 rounded-md px-3 font-mono text-xs font-semibold"
                                style={{
                                    backgroundColor: certCategory === cat ? 'var(--accent-solid)' : 'var(--bg-surface)',
                                    color: certCategory === cat ? 'var(--accent-solid-ink)' : 'var(--text-primary)',
                                }}
                            >
                                {cat === 'all' ? dict.common.all : cat}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {filteredCerts.map((cert) => {
                            const title = pick(cert.title_id, cert.title_en);
                            return (
                                <article
                                    key={cert.id}
                                    className="space-y-2.5 rounded-xl border p-3.5"
                                    style={{
                                        backgroundColor: 'var(--bg-surface)',
                                        borderColor: 'var(--border-subtle)',
                                    }}
                                >
                                    {cert.image_path && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setLightbox({
                                                    src: cert.image_path!,
                                                    alt: title,
                                                    caption: `${title} - ${cert.issuer}`,
                                                })
                                            }
                                            className="relative block w-full overflow-hidden rounded-lg"
                                            style={{ backgroundColor: 'var(--bg-inset)' }}
                                        >
                                            <img
                                                src={cert.image_path}
                                                alt={title}
                                                className="aspect-[16/10] w-full object-contain"
                                            />
                                            <Maximize2 className="absolute bottom-2 right-2 h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                                        </button>
                                    )}
                                    <p className="font-mono text-[11px]" style={{ color: 'var(--accent-amber)' }}>
                                        {cert.category}
                                    </p>
                                    <h2 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                                        {title}
                                    </h2>
                                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                                        {cert.issuer}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            );
        }

        if (path === '/experience') {
            return (
                <div className="space-y-6">
                    <header>
                        <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                            // experience.md
                        </p>
                        <h1 className="mt-1 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
                            {dict.experience.title}
                        </h1>
                    </header>

                    <div className="divide-y border-t border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                        {experiences.map((exp) => (
                            <article key={exp.id} className="grid grid-cols-1 gap-4 py-6 lg:grid-cols-12" style={{ borderColor: 'var(--border-subtle)' }}>
                                <div className="lg:col-span-4">
                                    <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                                        {exp.start_date} - {exp.is_current ? dict.experience.present : exp.end_date}
                                    </p>
                                    <h2 className="mt-1 text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                                        {pick(exp.position_id, exp.position_en)}
                                    </h2>
                                    <p className="text-xs" style={{ color: 'var(--accent-amber)' }}>
                                        {exp.organization}
                                    </p>
                                </div>
                                <div className="lg:col-span-8">
                                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                        {pick(exp.description_id, exp.description_en)}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            );
        }

        if (path === '/contact') {
            return (
                <div className="space-y-8">
                    <header>
                        <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                            // contact.md
                        </p>
                        <h1 className="mt-1 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
                            {dict.contact.title}
                        </h1>
                        <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                            {dict.contact.subtitle}
                        </p>
                    </header>

                    {flash.success && (
                        <div
                            className="rounded-lg border px-4 py-3 text-sm"
                            style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--status-success)',
                                color: 'var(--status-success)',
                            }}
                        >
                            {flash.success}
                        </div>
                    )}

                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                        <div className="space-y-3 lg:col-span-5">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.id}
                                    href={link.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center justify-between rounded-lg border px-4 py-3 text-sm"
                                    style={{
                                        backgroundColor: 'var(--bg-surface)',
                                        borderColor: 'var(--border-subtle)',
                                        color: 'var(--text-primary)',
                                    }}
                                >
                                    <span>{link.label}</span>
                                    <ExternalLink className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                                </a>
                            ))}
                        </div>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                contactForm.post('/contact', {
                                    preserveScroll: true,
                                    onSuccess: () => contactForm.reset(),
                                });
                            }}
                            className="space-y-3 rounded-xl border p-5 lg:col-span-7"
                            style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-subtle)',
                            }}
                        >
                            <FormErrorsAlert errors={contactForm.errors} />
                            <input
                                type="text"
                                tabIndex={-1}
                                autoComplete="off"
                                className="hidden"
                                value={contactForm.data.website}
                                onChange={(e) => contactForm.setData('website', e.target.value)}
                            />
                            <input
                                type="text"
                                value={contactForm.data.name}
                                onChange={(e) => contactForm.setData('name', e.target.value)}
                                placeholder={dict.contact.namePlaceholder}
                                className="min-h-10 w-full rounded-lg border px-3 text-sm"
                                style={{
                                    backgroundColor: 'var(--bg-canvas)',
                                    borderColor: 'var(--border-subtle)',
                                    color: 'var(--text-primary)',
                                }}
                            />
                            <input
                                type="email"
                                value={contactForm.data.email}
                                onChange={(e) => contactForm.setData('email', e.target.value)}
                                placeholder={dict.contact.emailPlaceholder}
                                className="min-h-10 w-full rounded-lg border px-3 text-sm"
                                style={{
                                    backgroundColor: 'var(--bg-canvas)',
                                    borderColor: 'var(--border-subtle)',
                                    color: 'var(--text-primary)',
                                }}
                            />
                            <input
                                type="text"
                                value={contactForm.data.subject}
                                onChange={(e) => contactForm.setData('subject', e.target.value)}
                                placeholder={dict.contact.subjectPlaceholder}
                                className="min-h-10 w-full rounded-lg border px-3 text-sm"
                                style={{
                                    backgroundColor: 'var(--bg-canvas)',
                                    borderColor: 'var(--border-subtle)',
                                    color: 'var(--text-primary)',
                                }}
                            />
                            <textarea
                                rows={4}
                                value={contactForm.data.message}
                                onChange={(e) => contactForm.setData('message', e.target.value)}
                                placeholder={dict.contact.messagePlaceholder}
                                className="w-full rounded-lg border p-3 text-sm"
                                style={{
                                    backgroundColor: 'var(--bg-canvas)',
                                    borderColor: 'var(--border-subtle)',
                                    color: 'var(--text-primary)',
                                }}
                            />
                            <button
                                type="submit"
                                disabled={contactForm.processing}
                                className="min-h-10 rounded-lg px-5 text-sm font-semibold"
                                style={{
                                    backgroundColor: 'var(--accent-solid)',
                                    color: 'var(--accent-solid-ink)',
                                }}
                            >
                                {contactForm.processing ? dict.contact.submitting : dict.contact.submit}
                            </button>
                        </form>
                    </div>
                </div>
            );
        }

        return (
            <div className="py-10 text-center">
                <Link href="/" className="font-mono text-sm underline" style={{ color: 'var(--accent)' }}>
                    {dict.nav.home}
                </Link>
            </div>
        );
    };

    return (
        <>
            <SeoHead seo={seo} />
            <WorkspaceShell
                activePathOverride={activePath}
                onOpenPath={(next) => setActivePath(next)}
                renderPathContent={renderPathContent}
            />
            <ImageLightbox
                src={lightbox?.src ?? null}
                alt={lightbox?.alt ?? ''}
                caption={lightbox?.caption}
                onClose={() => setLightbox(null)}
            />
        </>
    );
}

Workspace.layout = (page: React.ReactNode) => <PublicLayout>{page}</PublicLayout>;

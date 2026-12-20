import { Link } from '@inertiajs/react';
import { ArrowLeft, ExternalLink, GitBranch } from 'lucide-react';
import React, { useState } from 'react';
import { ImageLightbox } from '@/components/ImageLightbox';
import { PublicLayout } from '@/components/PublicLayout';
import { SeoHead } from '@/components/SeoHead';
import { useAudio } from '@/features/audio/AudioContext';
import { useLocale } from '@/hooks/useLocale';
import { ProjectRecord, SeoMeta } from '@/types/portfolio';

export default function ProjectDetail({
    seo,
    project,
}: {
    seo: SeoMeta;
    project: ProjectRecord;
}) {
    const { locale, dict, pick } = useLocale();
    const { playSound } = useAudio();
    const [lightbox, setLightbox] = useState<{ src: string; alt: string; caption?: string } | null>(null);

    const title = pick(project.title_id, project.title_en);
    const problemText = pick(project.problem_statement_id, project.problem_statement_en).trim();
    const architectureText = pick(project.architecture_overview_id, project.architecture_overview_en).trim();
    const databaseText = pick(project.database_overview_id, project.database_overview_en).trim();
    const challengesText = pick(project.challenges_id, project.challenges_en).trim();
    const solutionsText = pick(project.solutions_id, project.solutions_en).trim();
    const objectives = ((locale === 'en' ? project.objectives_en : project.objectives_id) ?? [])
        .map((item) => item.trim())
        .filter(Boolean);
    const features = ((locale === 'en' ? project.features_en : project.features_id) ?? [])
        .map((item) => item.trim())
        .filter(Boolean);
    const d = dict.projects.detail;

    return (
        <>
            <SeoHead seo={seo} />
            <article className="space-y-12">
                <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 font-mono text-xs">
                    <Link
                        href="/projects"
                        onClick={() => playSound('navigate')}
                        className="inline-flex items-center gap-1.5 underline underline-offset-4"
                        style={{ color: 'var(--accent)' }}
                    >
                        <ArrowLeft className="h-3.5 w-3.5" />
                        <span>{dict.nav.projects}</span>
                    </Link>
                    <span style={{ color: 'var(--text-secondary)' }}>/</span>
                    <span style={{ color: 'var(--text-secondary)' }}>{project.slug}</span>
                </nav>

                {/* 1. Project Overview */}
                <header className="grid grid-cols-1 items-center gap-8 border-b pb-10 lg:grid-cols-12" style={{ borderColor: 'var(--border-subtle)' }}>
                    <div className="lg:col-span-6">
                        <div className="mb-3 flex flex-wrap items-center gap-2 font-mono text-xs">
                            <span
                                className="rounded px-2 py-0.5"
                                style={{ backgroundColor: 'var(--accent-muted)', color: 'var(--accent)' }}
                            >
                                {pick(project.status_id, project.status_en)}
                            </span>
                            <span style={{ color: 'var(--text-secondary)' }}>{project.category}</span>
                            <span style={{ color: 'var(--text-secondary)' }}>{project.year}</span>
                        </div>
                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
                            {title}
                        </h1>
                        <p className="mt-4 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                            {pick(project.short_description_id, project.short_description_en)}
                        </p>
                    </div>

                    {project.cover_image && (
                        <div className="lg:col-span-6">
                            <button
                                type="button"
                                onClick={() => {
                                    playSound('modalOpen');
                                    setLightbox({ src: project.cover_image!, alt: title, caption: title });
                                }}
                                className="block w-full overflow-hidden rounded-xl shadow-xl"
                                style={{ backgroundColor: 'var(--bg-inset)' }}
                            >
                                <img
                                    src={project.cover_image}
                                    alt={title}
                                    className="aspect-[16/10] w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                                />
                            </button>
                        </div>
                    )}
                </header>

                <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
                    <div className="space-y-10 lg:col-span-8">
                        {/* 2. Background */}
                        <section>
                            <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                                {d.background}
                            </h2>
                            <p className="mt-2.5 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                                {pick(project.full_description_id, project.full_description_en)}
                            </p>
                        </section>

                        {/* 3. Problem */}
                        {problemText && (
                            <section className="border-t pt-8" style={{ borderColor: 'var(--border-subtle)' }}>
                                <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                                    {d.problem}
                                </h2>
                                <p className="mt-2.5 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                                    {problemText}
                                </p>
                            </section>
                        )}

                        {/* 4. Objectives & 5. Key Features */}
                        {(objectives.length > 0 || features.length > 0) && (
                            <section
                                className={`grid grid-cols-1 gap-8 border-t pt-8 ${
                                    objectives.length > 0 && features.length > 0 ? 'sm:grid-cols-2' : ''
                                }`}
                                style={{ borderColor: 'var(--border-subtle)' }}
                            >
                                {objectives.length > 0 && (
                                    <div>
                                        <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                                            {d.objectives}
                                        </h2>
                                        <ul className="mt-3 space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                                            {objectives.map((obj, idx) => (
                                                <li key={`${idx}-${obj}`} className="flex items-start gap-2">
                                                    <span className="font-mono" style={{ color: 'var(--accent)' }} aria-hidden="true">
                                                        +
                                                    </span>
                                                    <span>{obj}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}

                                {features.length > 0 && (
                                    <div>
                                        <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                                            {d.features}
                                        </h2>
                                        <ul className="mt-3 space-y-2 text-sm" style={{ color: 'var(--text-secondary)' }}>
                                            {features.map((feat, idx) => (
                                                <li key={`${idx}-${feat}`} className="flex items-start gap-2">
                                                    <span className="font-mono" style={{ color: 'var(--accent)' }} aria-hidden="true">
                                                        &gt;
                                                    </span>
                                                    <span>{feat}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </section>
                        )}

                        {/* 6. Technical Architecture & 7. Database Overview */}
                        {(architectureText || databaseText) && (
                            <section className="space-y-6 border-t pt-8" style={{ borderColor: 'var(--border-subtle)' }}>
                                {architectureText && (
                                    <div>
                                        <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                                            {d.architecture}
                                        </h2>
                                        <p className="mt-2 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                                            {architectureText}
                                        </p>
                                    </div>
                                )}

                                {databaseText && (
                                    <div>
                                        <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                                            {d.database}
                                        </h2>
                                        <p className="mt-2 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                                            {databaseText}
                                        </p>
                                    </div>
                                )}
                            </section>
                        )}

                        {/* 10. Challenges & Solutions */}
                        {(challengesText || solutionsText) && (
                            <section
                                className={`grid grid-cols-1 gap-8 border-t pt-8 ${
                                    challengesText && solutionsText ? 'sm:grid-cols-2' : ''
                                }`}
                                style={{ borderColor: 'var(--border-subtle)' }}
                            >
                                {challengesText && (
                                    <div>
                                        <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                                            {d.challenges}
                                        </h2>
                                        <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                            {challengesText}
                                        </p>
                                    </div>
                                )}
                                {solutionsText && (
                                    <div>
                                        <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                                            {d.solutions}
                                        </h2>
                                        <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                            {solutionsText}
                                        </p>
                                    </div>
                                )}
                            </section>
                        )}

                        {/* 9. Screenshots Gallery */}
                        {project.images && project.images.length > 0 && (
                            <section className="border-t pt-8" style={{ borderColor: 'var(--border-subtle)' }}>
                                <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                                    {d.screenshots}
                                </h2>
                                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                                    {project.images.map((img) => {
                                        const cap = pick(img.caption_id, img.caption_en, title);
                                        return (
                                            <button
                                                key={img.id}
                                                type="button"
                                                onClick={() => {
                                                    playSound('modalOpen');
                                                    setLightbox({ src: img.image_path, alt: cap, caption: cap });
                                                }}
                                                className="overflow-hidden rounded-xl text-left shadow-md"
                                                style={{ backgroundColor: 'var(--bg-inset)' }}
                                            >
                                                <img
                                                    src={img.image_path}
                                                    alt={cap}
                                                    loading="lazy"
                                                    className="aspect-[16/10] w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                                                />
                                                <p className="px-3 py-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                                                    {cap}
                                                </p>
                                            </button>
                                        );
                                    })}
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Sidebar: 8. Tech Stack + 11. Repository + 12. Live Demo */}
                    <aside className="space-y-8 border-t pt-8 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0" style={{ borderColor: 'var(--border-subtle)' }}>
                        <section>
                            <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                                {d.stack}
                            </h2>
                            <div className="mt-3 flex flex-wrap gap-1.5">
                                {(project.tech_stack ?? []).map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded px-2.5 py-1 font-mono text-xs"
                                        style={{
                                            backgroundColor: 'var(--bg-panel)',
                                            color: 'var(--text-primary)',
                                        }}
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </section>

                        <section className="space-y-3 border-t pt-6" style={{ borderColor: 'var(--border-subtle)' }}>
                            <div>
                                <h2 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                                    {d.repository}
                                </h2>
                                {project.repository_url ? (
                                    <a
                                        href={project.repository_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-4"
                                        style={{ color: 'var(--accent)' }}
                                    >
                                        <GitBranch className="h-4 w-4" />
                                        <span>GitHub</span>
                                    </a>
                                ) : (
                                    <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                                        {d.notAvailable}
                                    </p>
                                )}
                            </div>

                            <div>
                                <h2 className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                                    {d.liveDemo}
                                </h2>
                                {project.live_demo_url ? (
                                    <a
                                        href={project.live_demo_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-1.5 inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-4"
                                        style={{ color: 'var(--accent)' }}
                                    >
                                        <ExternalLink className="h-4 w-4" />
                                        <span>{project.live_demo_url}</span>
                                    </a>
                                ) : (
                                    <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                                        {d.notAvailable}
                                    </p>
                                )}
                            </div>
                        </section>

                        <Link
                            href="/projects"
                            onClick={() => playSound('navigate')}
                            className="inline-flex min-h-11 w-full items-center justify-center rounded-lg px-4 text-sm font-semibold"
                            style={{
                                backgroundColor: 'var(--bg-panel)',
                                color: 'var(--text-primary)',
                            }}
                        >
                            {dict.common.backToProjects}
                        </Link>
                    </aside>
                </div>
            </article>

            <ImageLightbox
                src={lightbox?.src ?? null}
                alt={lightbox?.alt ?? ''}
                caption={lightbox?.caption}
                onClose={() => setLightbox(null)}
            />
        </>
    );
}

ProjectDetail.layout = (page: React.ReactNode) => <PublicLayout>{page}</PublicLayout>;

import { Link } from '@inertiajs/react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { ImageLightbox } from '@/components/ImageLightbox';
import { PublicLayout } from '@/components/PublicLayout';
import { SeoHead } from '@/components/SeoHead';
import { useAudio } from '@/features/audio/AudioContext';
import { useDeva } from '@/features/deva/hooks/useDeva';
import { useLocale } from '@/hooks/useLocale';
import { ProjectRecord, SeoMeta } from '@/types/portfolio';

export default function Projects({
    seo,
    projects,
}: {
    seo: SeoMeta;
    projects: ProjectRecord[];
}) {
    const { dict, pick } = useLocale();
    const { playSound } = useAudio();
    const { highlightedSectionId } = useDeva();

    const [category, setCategory] = useState<string>('all');
    const [search, setSearch] = useState('');
    const [lightbox, setLightbox] = useState<{ src: string; alt: string; caption?: string } | null>(null);

    const categories = useMemo(() => {
        const present = Array.from(new Set(projects.map((p) => p.category)));
        return ['all', ...present];
    }, [projects]);

    const filtered = useMemo(() => {
        const q = search.trim().toLowerCase();
        return projects.filter((p) => {
            const matchCat = category === 'all' || p.category === category;
            const title = `${p.title_id} ${p.title_en}`.toLowerCase();
            const desc = `${p.short_description_id} ${p.short_description_en}`.toLowerCase();
            const stack = (p.tech_stack ?? []).join(' ').toLowerCase();
            return matchCat && (!q || title.includes(q) || desc.includes(q) || stack.includes(q));
        });
    }, [category, projects, search]);

    const isHighlighted = highlightedSectionId === 'projects-list';

    return (
        <>
            <SeoHead seo={seo} />
            <div className="space-y-8">
                <header className="max-w-3xl">
                    <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                        {dict.projects.eyebrow}
                    </p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
                        {dict.projects.title}
                    </h1>
                    <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                        {dict.projects.subtitle}
                    </p>
                </header>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap gap-2" role="tablist" aria-label={dict.projects.title}>
                        {categories.map((cat) => {
                            const active = category === cat;
                            return (
                                <button
                                    key={cat}
                                    type="button"
                                    role="tab"
                                    aria-selected={active}
                                    onClick={() => {
                                        setCategory(cat);
                                        playSound('notify');
                                    }}
                                    className="relative min-h-11 rounded-lg px-4 text-xs font-semibold transition-colors"
                                    style={{
                                        backgroundColor: active ? 'transparent' : 'var(--bg-surface)',
                                        color: active ? 'var(--accent-solid-ink)' : 'var(--text-primary)',
                                    }}
                                >
                                    {active && (
                                        <motion.span
                                            layoutId="projects-tab-active"
                                            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                                            className="absolute inset-0 rounded-lg"
                                            style={{ backgroundColor: 'var(--accent-solid)' }}
                                        />
                                    )}
                                    <span className="relative z-10">
                                        {dict.projects.categories[cat] ?? cat}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    <div className="w-full sm:w-72">
                        <label htmlFor="project-search-input" className="sr-only">
                            {dict.common.searchPlaceholder}
                        </label>
                        <input
                            id="project-search-input"
                            type="search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder={dict.common.searchPlaceholder}
                            className="min-h-11 w-full rounded-lg border px-3 text-sm"
                            style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-strong)',
                                color: 'var(--text-primary)',
                            }}
                        />
                    </div>
                </div>

                <section
                    data-deva-section="projects-list"
                    className={isHighlighted ? 'deva-highlight-target' : ''}
                >
                    {filtered.length === 0 ? (
                        <div className="rounded-xl p-10 text-center" style={{ backgroundColor: 'var(--bg-surface)' }}>
                            <p className="text-base font-semibold" style={{ color: 'var(--text-primary)' }}>
                                {dict.common.noResults}
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setCategory('all');
                                    setSearch('');
                                }}
                                className="mt-4 min-h-11 rounded-lg px-4 text-xs font-semibold"
                                style={{
                                    backgroundColor: 'var(--accent-solid)',
                                    color: 'var(--accent-solid-ink)',
                                }}
                            >
                                {dict.common.resetFilter}
                            </button>
                        </div>
                    ) : (
                        <div className="divide-y border-t border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                            {filtered.map((project, idx) => (
                                <motion.article
                                    key={project.id}
                                    initial={{ opacity: 0, y: 14 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                                    className="grid grid-cols-1 items-center gap-6 py-8 lg:grid-cols-12"
                                    style={{ borderColor: 'var(--border-subtle)' }}
                                >
                                    <div className="lg:col-span-4">
                                        {project.cover_image && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    playSound('modalOpen');
                                                    setLightbox({
                                                        src: project.cover_image!,
                                                        alt: pick(project.title_id, project.title_en),
                                                        caption: pick(project.title_id, project.title_en),
                                                    });
                                                }}
                                                className="block w-full overflow-hidden rounded-xl border"
                                                style={{
                                                    backgroundColor: 'var(--bg-surface)',
                                                    borderColor: 'var(--border-subtle)',
                                                    boxShadow: 'var(--shadow-subtle)',
                                                }}
                                            >
                                                <img
                                                    src={project.cover_image}
                                                    alt={pick(project.title_id, project.title_en)}
                                                    loading="lazy"
                                                    className="aspect-[16/10] w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                                                />
                                            </button>
                                        )}
                                    </div>

                                    <div className="lg:col-span-6">
                                        <div className="mb-2 flex flex-wrap items-center gap-2 font-mono text-xs">
                                            <span style={{ color: 'var(--accent)' }}>{project.category}</span>
                                            <span style={{ color: 'var(--text-secondary)' }}>{project.year}</span>
                                            <span style={{ color: 'var(--text-secondary)' }}>
                                                {pick(project.status_id, project.status_en)}
                                            </span>
                                        </div>
                                        <h2 className="text-xl font-bold sm:text-2xl" style={{ color: 'var(--text-primary)' }}>
                                            {pick(project.title_id, project.title_en)}
                                        </h2>
                                        <p className="mt-2 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                                            {pick(project.short_description_id, project.short_description_en)}
                                        </p>
                                        <div className="mt-3.5 flex flex-wrap gap-1.5">
                                            {(project.tech_stack ?? []).map((tech) => (
                                                <span
                                                    key={tech}
                                                    className="rounded px-2.5 py-0.5 font-mono text-xs"
                                                    style={{
                                                        backgroundColor: 'var(--bg-panel)',
                                                        color: 'var(--text-primary)',
                                                    }}
                                                >
                                                    {tech}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="flex lg:col-span-2 lg:justify-end">
                                        <Link
                                            href={`/projects/${project.slug}`}
                                            onClick={() => playSound('navigate')}
                                            className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-lg px-4 text-sm font-semibold lg:w-auto"
                                            style={{
                                                backgroundColor: 'var(--bg-panel)',
                                                color: 'var(--text-primary)',
                                            }}
                                        >
                                            <span>{dict.common.viewDetail}</span>
                                            <ArrowRight className="h-4 w-4" />
                                        </Link>
                                    </div>
                                </motion.article>
                            ))}
                        </div>
                    )}
                </section>
            </div>

            <ImageLightbox
                src={lightbox?.src ?? null}
                alt={lightbox?.alt ?? ''}
                caption={lightbox?.caption}
                onClose={() => setLightbox(null)}
            />
        </>
    );
}

Projects.layout = (page: React.ReactNode) => <PublicLayout>{page}</PublicLayout>;

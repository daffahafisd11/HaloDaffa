import { motion } from 'framer-motion';
import React from 'react';
import { PublicLayout } from '@/components/PublicLayout';
import { SeoHead } from '@/components/SeoHead';
import { useDeva } from '@/features/deva/hooks/useDeva';
import { useLocale } from '@/hooks/useLocale';
import { ExperienceRecord, SeoMeta } from '@/types/portfolio';

export default function Experience({
    seo,
    experiences,
}: {
    seo: SeoMeta;
    experiences: ExperienceRecord[];
}) {
    const { locale, dict, pick } = useLocale();
    const { highlightedSectionId } = useDeva();
    const isHighlighted = highlightedSectionId === 'experience-timeline';

    return (
        <>
            <SeoHead seo={seo} />
            <div className="space-y-10">
                <header className="max-w-3xl">
                    <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                        {dict.experience.eyebrow}
                    </p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
                        {dict.experience.title}
                    </h1>
                    <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                        {dict.experience.subtitle}
                    </p>
                </header>

                <section
                    data-deva-section="experience-timeline"
                    className={`divide-y border-t border-b ${isHighlighted ? 'deva-highlight-target' : ''}`}
                    style={{ borderColor: 'var(--border-subtle)' }}
                >
                    {experiences.map((exp, idx) => {
                        const responsibilities =
                            (locale === 'en' ? exp.responsibilities_en : exp.responsibilities_id) ?? [];

                        return (
                            <motion.article
                                key={exp.id}
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.35, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                                className="grid grid-cols-1 gap-6 py-8 lg:grid-cols-12"
                                style={{ borderColor: 'var(--border-subtle)' }}
                            >
                                <div className="lg:col-span-4">
                                    <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                                        {exp.start_date} - {exp.is_current ? dict.experience.present : exp.end_date}
                                    </p>
                                    <h2 className="mt-1.5 text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                                        {pick(exp.position_id, exp.position_en)}
                                    </h2>
                                    <p className="mt-0.5 text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                                        {exp.organization}
                                    </p>
                                </div>

                                <div className="space-y-4 lg:col-span-8">
                                    <p className="text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                                        {pick(exp.description_id, exp.description_en)}
                                    </p>

                                    {responsibilities.length > 0 && (
                                        <div>
                                            <h3 className="font-mono text-xs uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                                                {dict.experience.responsibilities}
                                            </h3>
                                            <ul className="mt-2 space-y-1.5 text-sm" style={{ color: 'var(--text-primary)' }}>
                                                {responsibilities.map((item) => (
                                                    <li key={item} className="flex items-start gap-2.5">
                                                        <span className="font-mono" style={{ color: 'var(--accent)' }} aria-hidden="true">
                                                            &gt;
                                                        </span>
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}

                                    {(exp.technologies ?? []).length > 0 && (
                                        <div className="flex flex-wrap gap-1.5 pt-1">
                                            {exp.technologies.map((tech) => (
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
                                    )}
                                </div>
                            </motion.article>
                        );
                    })}
                </section>
            </div>
        </>
    );
}

Experience.layout = (page: React.ReactNode) => <PublicLayout>{page}</PublicLayout>;

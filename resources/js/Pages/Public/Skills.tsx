import { motion } from 'framer-motion';
import { CheckCircle2, Code2, Cpu, Database, Layout as LayoutIcon, Server, Shield, Terminal } from 'lucide-react';
import React from 'react';
import { PublicLayout } from '@/components/PublicLayout';
import { SeoHead } from '@/components/SeoHead';
import { useDeva } from '@/features/deva/hooks/useDeva';
import { useLocale } from '@/hooks/useLocale';
import { SeoMeta, SkillCategoryRecord } from '@/types/portfolio';

function SkillIcon({ name }: { name: string }) {
    const cls = 'h-4 w-4 shrink-0';
    switch (name) {
        case 'server':
            return <Server className={cls} />;
        case 'shield':
            return <Shield className={cls} />;
        case 'database':
            return <Database className={cls} />;
        case 'terminal':
            return <Terminal className={cls} />;
        case 'layout':
            return <LayoutIcon className={cls} />;
        case 'check-circle':
            return <CheckCircle2 className={cls} />;
        case 'cpu':
            return <Cpu className={cls} />;
        default:
            return <Code2 className={cls} />;
    }
}

export default function Skills({
    seo,
    skillCategories,
}: {
    seo: SeoMeta;
    skillCategories: SkillCategoryRecord[];
}) {
    const { dict, pick } = useLocale();
    const { highlightedSectionId } = useDeva();
    const isHighlighted = highlightedSectionId === 'skills-matrix';

    return (
        <>
            <SeoHead seo={seo} />
            <div className="space-y-12">
                <header className="max-w-3xl">
                    <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                        {dict.skills.eyebrow}
                    </p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
                        {dict.skills.title}
                    </h1>
                    <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                        {dict.skills.subtitle}
                    </p>
                </header>

                <section
                    data-deva-section="skills-matrix"
                    className={`space-y-12 ${isHighlighted ? 'deva-highlight-target' : ''}`}
                >
                    {skillCategories.map((cat, idx) => (
                        <motion.div
                            key={cat.id}
                            initial={{ opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                            className="grid grid-cols-1 gap-6 border-t pt-8 lg:grid-cols-12"
                            style={{ borderColor: 'var(--border-subtle)' }}
                        >
                            <div className="lg:col-span-4">
                                <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                                    {pick(cat.name_id, cat.name_en)}
                                </h2>
                            </div>

                            <div className="divide-y lg:col-span-8" style={{ borderColor: 'var(--border-subtle)' }}>
                                {cat.skills.map((skill) => (
                                    <article key={skill.id} className="py-4 first:pt-0" style={{ borderColor: 'var(--border-subtle)' }}>
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <div className="flex items-center gap-2.5">
                                                <span style={{ color: 'var(--accent)' }}>
                                                    <SkillIcon name={skill.icon} />
                                                </span>
                                                <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                                                    {skill.name}
                                                </h3>
                                            </div>
                                            {(skill.proficiency_label_id || skill.proficiency_label_en) && (
                                                <span
                                                    className="rounded px-2.5 py-0.5 font-mono text-xs"
                                                    style={{
                                                        backgroundColor: 'var(--bg-panel)',
                                                        color: 'var(--accent)',
                                                    }}
                                                >
                                                    {pick(skill.proficiency_label_id, skill.proficiency_label_en)}
                                                </span>
                                            )}
                                        </div>
                                        <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                            {pick(skill.description_id, skill.description_en)}
                                        </p>
                                    </article>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </section>
            </div>
        </>
    );
}

Skills.layout = (page: React.ReactNode) => <PublicLayout>{page}</PublicLayout>;

import { Link } from '@inertiajs/react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Mail, Terminal as TerminalIcon } from 'lucide-react';
import React, { useState } from 'react';
import { HeroBioCodeCard, LayeredWavesBackdrop } from '@/components/HeroBackdrop';
import { ImageLightbox } from '@/components/ImageLightbox';
import { PublicLayout } from '@/components/PublicLayout';
import { SeoHead } from '@/components/SeoHead';
import { useAudio } from '@/features/audio/AudioContext';
import { DevaCharacter } from '@/features/deva/components/DevaCharacter';
import { useDeva } from '@/features/deva/hooks/useDeva';
import { useLocale } from '@/hooks/useLocale';
import {
    CertificateRecord,
    ExperienceRecord,
    ProfileRecord,
    ProjectRecord,
    SeoMeta,
    SkillCategoryRecord,
} from '@/types/portfolio';

interface HomeProps {
    seo: SeoMeta;
    profile: ProfileRecord | null;
    skillCategories: SkillCategoryRecord[];
    projects: ProjectRecord[];
    certificates: CertificateRecord[];
    experiences: ExperienceRecord[];
}

export default function Home({
    seo,
    profile,
    skillCategories,
    projects,
    certificates,
    experiences,
}: HomeProps) {
    const { dict, pick, dbText } = useLocale();
    const { playSound } = useAudio();
    const { state: devaState, openPanel } = useDeva();
    const prefersReduced = useReducedMotion();
    const [lightbox, setLightbox] = useState<{ src: string; alt: string; caption?: string } | null>(null);

    const headline = pick(profile?.headline_id, profile?.headline_en, 'HaloDaffa');
    const summary = pick(profile?.summary_id, profile?.summary_en);
    const role = pick(profile?.role_id, profile?.role_en);
    const badgeText = dbText('hero.badge', dict.home.heroBadgeFallback);

    const focusItems = skillCategories
        .slice(0, 3)
        .map((cat) => `${pick(cat.name_id, cat.name_en)}: ${cat.skills.slice(0, 2).map((s) => s.name).join(', ')}`);

    return (
        <>
            <SeoHead seo={seo} />

            {/* 1. Clean Editorial Hero + Animated Bio Code Card + Luminous Layered Waves */}
            <section className="relative flex min-h-[72dvh] w-full items-center overflow-hidden pb-28 pt-10 sm:pb-36 sm:pt-14 lg:pb-44 lg:pt-16">
                <div className="relative z-10 mx-auto grid w-full max-w-[82rem] grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
                    <div className="lg:col-span-6">
                        <motion.div
                            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
                            className="mb-5 inline-flex items-center gap-2 rounded-md border px-3 py-1.5 font-mono text-xs"
                            style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--accent-ink)',
                            }}
                        >
                            <span>HaloDaffa</span>
                            <span aria-hidden="true">/</span>
                            <span style={{ color: 'var(--text-secondary)' }}>{badgeText}</span>
                        </motion.div>

                        <motion.p
                            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                            className="text-lg font-bold tracking-tight sm:text-2xl"
                            style={{ color: 'var(--accent-ink)' }}
                        >
                            {profile?.owner_name ?? 'Daffa Hafisd Prabowo'}
                        </motion.p>

                        <motion.p
                            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                            className="mt-1 font-mono text-xs uppercase tracking-wider sm:text-sm"
                            style={{ color: 'var(--accent-amber-ink)' }}
                        >
                            {role}
                        </motion.p>

                        <motion.h1
                            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
                            className="mt-3 font-bold tracking-tight"
                            style={{
                                color: 'var(--text-primary)',
                                fontSize: 'clamp(2.05rem, 4.1vw, 3.2rem)',
                                lineHeight: 1.12,
                            }}
                        >
                            {headline}
                        </motion.h1>

                        <motion.p
                            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
                            className="mt-5 max-w-xl text-sm leading-relaxed sm:text-base"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            {summary}
                        </motion.p>

                        <motion.div
                            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 14 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
                            className="mt-7 flex flex-wrap items-center gap-2.5 sm:mt-8 sm:gap-3"
                        >
                            <motion.div whileHover={prefersReduced ? undefined : { y: -2 }} whileTap={{ scale: 0.98 }}>
                                <Link
                                    href="/projects"
                                    onClick={() => playSound('navigate')}
                                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors sm:px-5"
                                    style={{
                                        backgroundColor: 'var(--accent-solid)',
                                        color: 'var(--accent-solid-ink)',
                                    }}
                                >
                                    <span>{dict.home.ctaProjects}</span>
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </motion.div>
                            <motion.div whileHover={prefersReduced ? undefined : { y: -2 }} whileTap={{ scale: 0.98 }}>
                                <Link
                                    href="/contact"
                                    onClick={() => playSound('navigate')}
                                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors hover:border-[var(--accent)] sm:px-5"
                                    style={{
                                        backgroundColor: 'var(--bg-surface)',
                                        borderColor: 'var(--border-subtle)',
                                        color: 'var(--text-primary)',
                                    }}
                                >
                                    <Mail className="h-4 w-4" />
                                    <span>{dict.home.ctaContact}</span>
                                </Link>
                            </motion.div>
                            <motion.button
                                type="button"
                                whileHover={prefersReduced ? undefined : { scale: 1.03, y: -1 }}
                                whileTap={{ scale: 0.97 }}
                                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, scale: 0.94 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.35, delay: 0.56 }}
                                onClick={openPanel}
                                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border px-4 py-2 text-xs font-semibold"
                                style={{
                                    backgroundColor: 'var(--bg-surface)',
                                    borderColor: 'var(--border-subtle)',
                                    color: 'var(--text-primary)',
                                }}
                            >
                                <DevaCharacter state={devaState} size="xs" />
                                <span>Deva</span>
                            </motion.button>
                        </motion.div>
                    </div>

                    <div className="flex justify-center lg:col-span-6 lg:justify-end">
                        <HeroBioCodeCard
                            ownerName={profile?.owner_name ?? 'Daffa Hafisd Prabowo'}
                            brandName={profile?.brand_name ?? 'HaloDaffa'}
                            location={profile?.location ?? 'Indonesia'}
                            role={role}
                            focusItems={focusItems}
                            learningItems={profile?.currently_learning ?? []}
                        />
                    </div>
                </div>

                <LayeredWavesBackdrop />
            </section>

            {/* Konten Portfolio Terstruktur */}
            <div className="mx-auto w-full max-w-[82rem] space-y-20 px-4 pt-14 sm:px-8 sm:pt-20 lg:px-10">
                {/* 2. About Preview */}
                <motion.section
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    aria-labelledby="home-about-heading"
                    className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12"
                >
                    <div className="lg:col-span-4">
                        <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                            {dict.home.aboutSectionLabel}
                        </p>
                        <h2 id="home-about-heading" className="mt-1.5 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
                            {dict.home.aboutSectionTitle}
                        </h2>
                    </div>

                    <div className="space-y-4 lg:col-span-8">
                        <p className="text-base leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            {pick(profile?.bio_id, profile?.bio_en)}
                        </p>
                        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            {pick(profile?.backend_focus_id, profile?.backend_focus_en)}
                        </p>
                        <div className="pt-1">
                            <Link
                                href="/about"
                                onClick={() => playSound('navigate')}
                                className="inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold underline underline-offset-4"
                                style={{ color: 'var(--accent)' }}
                            >
                                <span>{dict.home.readFullAbout}</span>
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </motion.section>

                {/* 3. Technical Expertise */}
                <motion.section
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    aria-labelledby="home-skills-heading"
                    className="border-t pt-14"
                    style={{ borderColor: 'var(--border-subtle)' }}
                >
                    <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
                        <div>
                            <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                                {dict.home.skillsSectionLabel}
                            </p>
                            <h2 id="home-skills-heading" className="mt-1.5 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
                                {dict.home.skillsSectionTitle}
                            </h2>
                        </div>
                        <Link
                            href="/skills"
                            onClick={() => playSound('navigate')}
                            className="inline-flex min-h-10 items-center text-sm font-semibold underline underline-offset-4"
                            style={{ color: 'var(--accent)' }}
                        >
                            {dict.common.viewAll}
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
                        {skillCategories.slice(0, 4).map((cat) => (
                            <div key={cat.id} className="space-y-3">
                                <h3 className="font-mono text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                                    {pick(cat.name_id, cat.name_en)}
                                </h3>
                                <ul className="space-y-2.5 border-l pl-4" style={{ borderColor: 'var(--border-subtle)' }}>
                                    {cat.skills.map((skill) => (
                                        <li key={skill.id}>
                                            <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                                                {skill.name}
                                            </p>
                                            {skill.proficiency_label_id && (
                                                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                                                    {pick(skill.proficiency_label_id, skill.proficiency_label_en)}
                                                </p>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </motion.section>

                {/* 4. Selected Projects (RANUSA, Kampung Trimulyo, Perpus Pintar) */}
                <motion.section
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.1 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    aria-labelledby="home-projects-heading"
                    className="border-t pt-14"
                    style={{ borderColor: 'var(--border-subtle)' }}
                >
                    <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
                        <div>
                            <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                                {dict.home.projectsSectionLabel}
                            </p>
                            <h2 id="home-projects-heading" className="mt-1.5 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
                                {dict.home.projectsSectionTitle}
                            </h2>
                        </div>
                        <Link
                            href="/projects"
                            onClick={() => playSound('navigate')}
                            className="inline-flex min-h-10 items-center text-sm font-semibold underline underline-offset-4"
                            style={{ color: 'var(--accent)' }}
                        >
                            {dict.common.viewAll}
                        </Link>
                    </div>

                    <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                        {projects.map((project, idx) => (
                            <motion.article
                                key={project.id}
                                initial={{ opacity: 0, y: 14 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.1 }}
                                transition={{ duration: 0.35, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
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
                                    <h3 className="text-xl font-bold sm:text-2xl" style={{ color: 'var(--text-primary)' }}>
                                        {pick(project.title_id, project.title_en)}
                                    </h3>
                                    <p className="mt-2 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                                        {pick(project.short_description_id, project.short_description_en)}
                                    </p>
                                    <div className="mt-3 flex flex-wrap gap-1.5">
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
                                        className="inline-flex min-h-11 items-center gap-1.5 rounded-lg px-4 text-sm font-semibold"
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
                </motion.section>

                {/* 5. Experience Preview */}
                <motion.section
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    aria-labelledby="home-exp-heading"
                    className="grid grid-cols-1 gap-8 border-t pt-14 lg:grid-cols-12"
                    style={{ borderColor: 'var(--border-subtle)' }}
                >
                    <div className="lg:col-span-4">
                        <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                            {dict.home.experienceSectionLabel}
                        </p>
                        <h2 id="home-exp-heading" className="mt-1.5 text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                            {dict.home.experienceSectionTitle}
                        </h2>
                        <Link
                            href="/experience"
                            onClick={() => playSound('navigate')}
                            className="mt-4 inline-flex min-h-10 items-center text-sm font-semibold underline underline-offset-4"
                            style={{ color: 'var(--accent)' }}
                        >
                            {dict.common.viewAll}
                        </Link>
                    </div>

                    <div className="space-y-6 lg:col-span-8">
                        {experiences.map((exp) => (
                            <div
                                key={exp.id}
                                className="border-l-2 pl-5"
                                style={{ borderColor: exp.is_current ? 'var(--accent)' : 'var(--border-subtle)' }}
                            >
                                <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                                    {exp.start_date} - {exp.is_current ? dict.experience.present : exp.end_date}
                                </p>
                                <h3 className="mt-1 text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                                    {pick(exp.position_id, exp.position_en)}
                                </h3>
                                <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
                                    {exp.organization}
                                </p>
                                <p className="mt-2 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                    {pick(exp.description_id, exp.description_en)}
                                </p>
                            </div>
                        ))}
                    </div>
                </motion.section>

                {/* 6. Certificates Preview */}
                <motion.section
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    aria-labelledby="home-certs-heading"
                    className="border-t pt-14"
                    style={{ borderColor: 'var(--border-subtle)' }}
                >
                    <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3">
                        <div>
                            <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                                {dict.home.certificatesSectionLabel}
                            </p>
                            <h2 id="home-certs-heading" className="mt-1.5 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
                                {dict.home.certificatesSectionTitle}
                            </h2>
                        </div>
                        <Link
                            href="/certificates"
                            onClick={() => playSound('navigate')}
                            className="inline-flex min-h-10 items-center text-sm font-semibold underline underline-offset-4"
                            style={{ color: 'var(--accent)' }}
                        >
                            {dict.common.viewAll}
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                        {certificates.map((cert) => (
                            <div key={cert.id} className="space-y-3">
                                {cert.image_path && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            playSound('modalOpen');
                                            setLightbox({
                                                src: cert.image_path!,
                                                alt: pick(cert.title_id, cert.title_en),
                                                caption: `${pick(cert.title_id, cert.title_en)} — ${cert.issuer}`,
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
                                            src={cert.image_path}
                                            alt={pick(cert.title_id, cert.title_en)}
                                            loading="lazy"
                                            className="aspect-[16/10] w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                                        />
                                    </button>
                                )}
                                <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                                    {cert.category} • {cert.issuer}
                                </p>
                                <h3 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                                    {pick(cert.title_id, cert.title_en)}
                                </h3>
                            </div>
                        ))}
                    </div>
                </motion.section>

                {/* 7. Contact CTA */}
                <motion.section
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    aria-labelledby="home-contact-heading"
                    className="flex flex-col items-start justify-between gap-6 rounded-xl border p-6 sm:flex-row sm:items-center sm:p-10"
                    style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-subtle)',
                        boxShadow: 'var(--shadow-subtle)',
                    }}
                >
                    <div className="max-w-2xl">
                        <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                            {dict.home.contactSectionLabel}
                        </p>
                        <h2 id="home-contact-heading" className="mt-1.5 text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
                            {dict.home.contactSectionTitle}
                        </h2>
                        <p className="mt-2 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                            {dict.home.contactSectionDesc}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="/contact"
                            onClick={() => playSound('navigate')}
                            className="inline-flex min-h-11 items-center gap-2 rounded-lg px-5 text-sm font-semibold"
                            style={{
                                backgroundColor: 'var(--accent-solid)',
                                color: 'var(--accent-solid-ink)',
                            }}
                        >
                            <Mail className="h-4 w-4" />
                            <span>{dict.home.ctaContact}</span>
                        </Link>
                        <Link
                            href="/terminal"
                            onClick={() => playSound('terminalExec')}
                            className="inline-flex min-h-11 items-center gap-2 rounded-lg px-4 font-mono text-xs font-semibold"
                            style={{
                                backgroundColor: 'var(--bg-panel)',
                                color: 'var(--text-primary)',
                            }}
                        >
                            <TerminalIcon className="h-4 w-4" />
                            <span>{dict.home.ctaTerminal}</span>
                        </Link>
                    </div>
                </motion.section>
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

Home.layout = (page: React.ReactNode) => <PublicLayout>{page}</PublicLayout>;

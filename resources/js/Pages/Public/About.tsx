import { Link } from '@inertiajs/react';
import React, { useMemo, useState } from 'react';
import { ImageLightbox } from '@/components/ImageLightbox';
import { JsonProfileViewer } from '@/components/JsonProfileViewer';
import { PublicLayout } from '@/components/PublicLayout';
import { SeoHead } from '@/components/SeoHead';
import { useAudio } from '@/features/audio/AudioContext';
import { useDeva } from '@/features/deva/hooks/useDeva';
import { useLocale } from '@/hooks/useLocale';
import { ProfileRecord, SeoMeta, SkillCategoryRecord } from '@/types/portfolio';

interface AboutProps {
    seo: SeoMeta;
    profile: ProfileRecord | null;
    skillCategories: SkillCategoryRecord[];
}

export default function About({ seo, profile, skillCategories }: AboutProps) {
    const { locale, dict, pick, site } = useLocale();
    const { playSound } = useAudio();
    const { highlightedSectionId } = useDeva();
    const [lightboxOpen, setLightboxOpen] = useState(false);

    const isHighlighted = highlightedSectionId === 'about-profile';

    const jsonData = useMemo(() => {
        if (!profile) return {};
        return {
            brand: profile.brand_name,
            owner: profile.owner_name,
            handle: profile.handle,
            role: pick(profile.role_id, profile.role_en),
            location: profile.location,
            headline: pick(profile.headline_id, profile.headline_en),
            focus: {
                backend: pick(profile.backend_focus_id, profile.backend_focus_en),
                fullstack: pick(profile.fullstack_interest_id, profile.fullstack_interest_en),
            },
            currentlyLearning: profile.currently_learning ?? [],
            careerGoal: pick(profile.career_goal_id, profile.career_goal_en),
            workstation: profile.workstation_profile ?? {},
            skillsByCategory: Object.fromEntries(
                skillCategories.map((cat) => [
                    pick(cat.name_id, cat.name_en),
                    cat.skills.map((s) => s.name),
                ])
            ),
            socialChannels: (site?.socialLinks ?? []).map((l) => ({
                platform: l.platform,
                url: l.url,
            })),
        };
    }, [pick, profile, site?.socialLinks, skillCategories]);

    return (
        <>
            <SeoHead seo={seo} />
            <div className="space-y-12">
                <header className="max-w-3xl">
                    <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                        {dict.about.eyebrow}
                    </p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
                        {profile?.owner_name ?? 'Daffa Hafisd Prabowo'}
                    </h1>
                    <p className="mt-2 text-base font-medium" style={{ color: 'var(--accent)' }}>
                        {pick(profile?.role_id, profile?.role_en)}
                    </p>
                </header>

                <section
                    data-deva-section="about-profile"
                    className={`grid grid-cols-1 items-start gap-10 lg:grid-cols-12 ${
                        isHighlighted ? 'deva-highlight-target' : ''
                    }`}
                >
                    <div className="space-y-8 lg:col-span-6">
                        {profile?.avatar_path && (
                            <button
                                type="button"
                                onClick={() => {
                                    playSound('modalOpen');
                                    setLightboxOpen(true);
                                }}
                                className="block w-full max-w-sm overflow-hidden rounded-xl text-left shadow-lg"
                                style={{ backgroundColor: 'var(--bg-inset)' }}
                            >
                                <img
                                    src={profile.avatar_path}
                                    alt={profile.owner_name}
                                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                                />
                            </button>
                        )}

                        <div className="space-y-6">
                            <div>
                                <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                                    {dict.about.summaryHeading}
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                                    {pick(profile?.bio_id, profile?.bio_en)}
                                </p>
                            </div>

                            <div>
                                <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                                    {dict.about.backendHeading}
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                                    {pick(profile?.backend_focus_id, profile?.backend_focus_en)}
                                </p>
                            </div>

                            <div>
                                <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                                    {dict.about.fullstackHeading}
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                                    {pick(profile?.fullstack_interest_id, profile?.fullstack_interest_en)}
                                </p>
                            </div>

                            <div>
                                <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                                    {dict.about.thinkingHeading}
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                                    {pick(profile?.thinking_style_id, profile?.thinking_style_en)}
                                </p>
                            </div>

                            <div>
                                <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                                    {dict.about.learningHeading}
                                </h2>
                                <ul className="mt-2 space-y-1.5 text-sm" style={{ color: 'var(--text-secondary)' }}>
                                    {(profile?.currently_learning ?? []).map((item) => (
                                        <li key={item} className="flex items-start gap-2">
                                            <span className="font-mono" style={{ color: 'var(--accent)' }} aria-hidden="true">
                                                +
                                            </span>
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                                    {dict.about.goalHeading}
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                                    {pick(profile?.career_goal_id, profile?.career_goal_en)}
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3 pt-2">
                            <Link
                                href="/projects"
                                onClick={() => playSound('navigate')}
                                className="inline-flex min-h-11 items-center rounded-lg px-5 text-sm font-semibold"
                                style={{
                                    backgroundColor: 'var(--accent-solid)',
                                    color: 'var(--accent-solid-ink)',
                                }}
                            >
                                {dict.home.ctaProjects}
                            </Link>
                            <Link
                                href="/contact"
                                onClick={() => playSound('navigate')}
                                className="inline-flex min-h-11 items-center rounded-lg px-5 text-sm font-semibold"
                                style={{
                                    backgroundColor: 'var(--bg-panel)',
                                    color: 'var(--text-primary)',
                                }}
                            >
                                {dict.home.ctaContact}
                            </Link>
                        </div>
                    </div>

                    {/* Retained JSON representation requested by the user ("di tentang sayanya di pertahankan menggunakan json") */}
                    <div className="lg:col-span-6">
                        <JsonProfileViewer
                            title={dict.about.jsonHeading}
                            subtitle={dict.about.jsonSubheading}
                            copyLabel={dict.about.copyJson}
                            copiedLabel={dict.common.copied}
                            data={jsonData}
                        />
                    </div>
                </section>
            </div>

            <ImageLightbox
                src={lightboxOpen ? profile?.avatar_path ?? null : null}
                alt={profile?.owner_name ?? 'Daffa Hafisd Prabowo'}
                caption={locale === 'en' ? 'Profile & Workstation' : 'Profil & Meja Kerja'}
                onClose={() => setLightboxOpen(false)}
            />
        </>
    );
}

About.layout = (page: React.ReactNode) => <PublicLayout>{page}</PublicLayout>;

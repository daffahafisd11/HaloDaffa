import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Maximize2, X } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { ImageLightbox } from '@/components/ImageLightbox';
import { PublicLayout } from '@/components/PublicLayout';
import { SeoHead } from '@/components/SeoHead';
import { useAudio } from '@/features/audio/AudioContext';
import { useDeva } from '@/features/deva/hooks/useDeva';
import { useLocale } from '@/hooks/useLocale';
import { CertificateRecord, SeoMeta } from '@/types/portfolio';

export default function Certificates({
    seo,
    certificates,
}: {
    seo: SeoMeta;
    certificates: CertificateRecord[];
}) {
    const { dict, pick } = useLocale();
    const { playSound } = useAudio();
    const { highlightedSectionId } = useDeva();

    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [detailModal, setDetailModal] = useState<CertificateRecord | null>(null);
    const [lightbox, setLightbox] = useState<{ src: string; alt: string; caption?: string } | null>(null);

    const categories = useMemo(
        () => ['all', ...Array.from(new Set(certificates.map((c) => c.category)))],
        [certificates]
    );

    const visible = useMemo(
        () =>
            selectedCategory === 'all'
                ? certificates
                : certificates.filter((c) => c.category === selectedCategory),
        [certificates, selectedCategory]
    );

    useEffect(() => {
        if (!detailModal) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setDetailModal(null);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [detailModal]);

    const isHighlighted = highlightedSectionId === 'certificates-grid';

    return (
        <>
            <SeoHead seo={seo} />
            <div className="space-y-8">
                <header className="max-w-3xl">
                    <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                        {dict.certificates.eyebrow}
                    </p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
                        {dict.certificates.title}
                    </h1>
                    <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                        {dict.certificates.subtitle}
                    </p>
                </header>

                <div className="flex flex-wrap gap-2" role="tablist" aria-label={dict.certificates.title}>
                    {categories.map((cat) => {
                        const active = selectedCategory === cat;
                        return (
                            <button
                                key={cat}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => {
                                    setSelectedCategory(cat);
                                    playSound('notify');
                                }}
                                className="min-h-11 rounded-lg px-4 text-xs font-semibold transition-colors"
                                style={{
                                    backgroundColor: active ? 'var(--accent-solid)' : 'var(--bg-surface)',
                                    color: active ? 'var(--accent-solid-ink)' : 'var(--text-primary)',
                                }}
                            >
                                {cat === 'all' ? dict.common.all : cat}
                            </button>
                        );
                    })}
                </div>

                <section
                    data-deva-section="certificates-grid"
                    className={isHighlighted ? 'deva-highlight-target' : ''}
                >
                    {visible.length === 0 ? (
                        <div className="rounded-xl p-10 text-center" style={{ backgroundColor: 'var(--bg-surface)' }}>
                            <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                                {dict.common.noResults}
                            </p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {visible.map((cert, idx) => {
                                const title = pick(cert.title_id, cert.title_en);
                                return (
                                    <motion.article
                                        key={cert.id}
                                        initial={{ opacity: 0, y: 14 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                                        className="space-y-3"
                                    >
                                        {cert.image_path && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    playSound('modalOpen');
                                                    setLightbox({
                                                        src: cert.image_path!,
                                                        alt: title,
                                                        caption: `${title} — ${cert.issuer}`,
                                                    });
                                                }}
                                                className="group relative block w-full overflow-hidden rounded-xl shadow-lg"
                                                style={{ backgroundColor: 'var(--bg-inset)' }}
                                            >
                                                <img
                                                    src={cert.image_path}
                                                    alt={title}
                                                    loading="lazy"
                                                    className="aspect-[16/11] w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                                                />
                                                <span
                                                    className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-md px-2 py-1 font-mono text-[11px]"
                                                    style={{ backgroundColor: 'rgba(255, 255, 255, 0.92)', border: '1px solid var(--border-subtle)', color: 'var(--accent-ink)' }}
                                                >
                                                    <Maximize2 className="h-3 w-3" />
                                                    <span>{dict.certificates.viewImage}</span>
                                                </span>
                                            </button>
                                        )}

                                        <div className="space-y-1">
                                            <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                                                {cert.category} • {cert.issued_at ?? '-'}
                                            </p>
                                            <h2 className="text-base font-bold sm:text-lg" style={{ color: 'var(--text-primary)' }}>
                                                {title}
                                            </h2>
                                            <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                                                {cert.issuer}
                                            </p>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                playSound('modalOpen');
                                                setDetailModal(cert);
                                            }}
                                            className="min-h-10 text-xs font-semibold underline underline-offset-4"
                                            style={{ color: 'var(--accent)' }}
                                        >
                                            {dict.common.viewDetail}
                                        </button>
                                    </motion.article>
                                );
                            })}
                        </div>
                    )}
                </section>
            </div>

            <AnimatePresence>
                {detailModal && (
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-label={pick(detailModal.title_id, detailModal.title_en)}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setDetailModal(null)}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-[#252821]/45 p-4 backdrop-blur-xs"
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            onClick={(e) => e.stopPropagation()}
                            className="w-full max-w-2xl overflow-hidden rounded-xl border"
                            style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-strong)',
                                boxShadow: 'var(--shadow-panel)',
                            }}
                        >
                            <div className="flex items-center justify-between border-b px-5 py-4" style={{ borderColor: 'var(--border-subtle)' }}>
                                <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                                    {pick(detailModal.title_id, detailModal.title_en)}
                                </h2>
                                <button
                                    type="button"
                                    onClick={() => setDetailModal(null)}
                                    aria-label={dict.nav.close}
                                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg"
                                    style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-primary)' }}
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>

                            <div className="space-y-4 p-5">
                                {detailModal.image_path && (
                                    <img
                                        src={detailModal.image_path}
                                        alt={pick(detailModal.title_id, detailModal.title_en)}
                                        className="max-h-72 w-full rounded-lg object-contain"
                                        style={{ backgroundColor: 'var(--bg-inset)' }}
                                    />
                                )}

                                <dl className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
                                    <div>
                                        <dt className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                                            {dict.certificates.issuer}
                                        </dt>
                                        <dd className="font-semibold" style={{ color: 'var(--text-primary)' }}>
                                            {detailModal.issuer}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                                            {dict.certificates.issuedAt}
                                        </dt>
                                        <dd className="font-mono" style={{ color: 'var(--text-primary)' }}>
                                            {detailModal.issued_at ?? '-'}
                                        </dd>
                                    </div>
                                    <div>
                                        <dt className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                                            {dict.certificates.credentialId}
                                        </dt>
                                        <dd className="break-all font-mono" style={{ color: 'var(--accent)' }}>
                                            {detailModal.credential_id ?? '-'}
                                        </dd>
                                    </div>
                                </dl>

                                {(detailModal.description_id || detailModal.description_en) && (
                                    <p className="text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                        {pick(detailModal.description_id, detailModal.description_en)}
                                    </p>
                                )}

                                {detailModal.credential_url && (
                                    <a
                                        href={detailModal.credential_url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex min-h-10 items-center gap-1.5 rounded-lg px-4 text-xs font-semibold"
                                        style={{
                                            backgroundColor: 'var(--accent-solid)',
                                            color: 'var(--accent-solid-ink)',
                                        }}
                                    >
                                        <ExternalLink className="h-3.5 w-3.5" />
                                        <span>{dict.certificates.verifyLink}</span>
                                    </a>
                                )}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <ImageLightbox
                src={lightbox?.src ?? null}
                alt={lightbox?.alt ?? ''}
                caption={lightbox?.caption}
                onClose={() => setLightbox(null)}
            />
        </>
    );
}

Certificates.layout = (page: React.ReactNode) => <PublicLayout>{page}</PublicLayout>;

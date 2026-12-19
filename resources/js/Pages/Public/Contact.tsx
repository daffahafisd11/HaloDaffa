import { useForm } from '@inertiajs/react';
import { ExternalLink, Mail } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { PublicLayout } from '@/components/PublicLayout';
import { SeoHead } from '@/components/SeoHead';
import { useAudio } from '@/features/audio/AudioContext';
import { useDeva } from '@/features/deva/hooks/useDeva';
import { useLocale } from '@/hooks/useLocale';
import { SeoMeta } from '@/types/portfolio';

interface SocialLinkItem {
    id: number;
    platform: string;
    label: string;
    url: string;
    icon: string;
}

export default function Contact({
    seo,
    socialLinks,
}: {
    seo: SeoMeta;
    socialLinks: SocialLinkItem[];
}) {
    const { dict, dbText, flash } = useLocale();
    const { playSound } = useAudio();
    const { highlightedSectionId, notifyState } = useDeva();
    const [clientErrors, setClientErrors] = useState<Record<string, string>>({});
    const [isOnline, setIsOnline] = useState<boolean>(
        typeof navigator !== 'undefined' ? navigator.onLine : true
    );

    const form = useForm({
        name: '',
        email: '',
        subject: '',
        message: '',
        website: '',
    });

    useEffect(() => {
        const onOnline = () => setIsOnline(true);
        const onOffline = () => setIsOnline(false);
        window.addEventListener('online', onOnline);
        window.addEventListener('offline', onOffline);
        return () => {
            window.removeEventListener('online', onOnline);
            window.removeEventListener('offline', onOffline);
        };
    }, []);

    const validate = () => {
        const v = dict.contact.validation;
        const next: Record<string, string> = {};
        if (!form.data.name.trim()) next.name = v.nameRequired;
        else if (form.data.name.trim().length < 2) next.name = v.nameMin;

        if (!form.data.email.trim()) next.email = v.emailRequired;
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.data.email.trim())) next.email = v.emailInvalid;

        if (!form.data.subject.trim()) next.subject = v.subjectRequired;
        else if (form.data.subject.trim().length < 3) next.subject = v.subjectMin;

        if (!form.data.message.trim()) next.message = v.messageRequired;
        else if (form.data.message.trim().length < 10) next.message = v.messageMin;

        setClientErrors(next);
        return Object.keys(next).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) {
            playSound('gameError');
            notifyState('error', dict.contact.validation.messageMin);
            return;
        }
        if (!isOnline) {
            playSound('gameError');
            return;
        }

        form.post('/contact', {
            preserveScroll: true,
            onSuccess: () => {
                form.reset();
                setClientErrors({});
                playSound('gameSuccess');
                notifyState('success', dict.contact.submit);
            },
            onError: () => {
                playSound('gameError');
            },
        });
    };

    const mergedError = (field: 'name' | 'email' | 'subject' | 'message') =>
        form.errors[field] || clientErrors[field];

    const isHighlighted = highlightedSectionId === 'contact-form-section';

    return (
        <>
            <SeoHead seo={seo} />
            <div className="space-y-10">
                <header className="max-w-3xl">
                    <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                        {dict.contact.eyebrow}
                    </p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
                        {dict.contact.title}
                    </h1>
                    <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                        {dbText('contact.intro', dict.contact.subtitle)}
                    </p>
                </header>

                {!isOnline && (
                    <div
                        role="status"
                        className="rounded-xl border p-4 text-sm"
                        style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--status-warn)',
                            color: 'var(--text-primary)',
                        }}
                    >
                        {dict.contact.offlineWarning}
                    </div>
                )}

                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                    <aside className="space-y-4 lg:col-span-5">
                        <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                            {dict.contact.channelsHeading}
                        </h2>
                        <div className="divide-y border-t border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                            {socialLinks.map((link) => (
                                <a
                                    key={link.id}
                                    href={link.url}
                                    target={link.url.startsWith('http') ? '_blank' : undefined}
                                    rel={link.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                                    className="flex items-center justify-between gap-3 py-4 transition-colors hover:opacity-85"
                                    style={{ borderColor: 'var(--border-subtle)' }}
                                >
                                    <div>
                                        <span className="block font-mono text-xs uppercase" style={{ color: 'var(--accent)' }}>
                                            {link.platform}
                                        </span>
                                        <span className="mt-0.5 block text-sm font-medium" style={{ color: 'var(--text-primary)' }}>
                                            {link.label}
                                        </span>
                                    </div>
                                    <ExternalLink className="h-4 w-4 shrink-0" style={{ color: 'var(--text-secondary)' }} />
                                </a>
                            ))}
                        </div>
                    </aside>

                    <section
                        data-deva-section="contact-form-section"
                        className={`rounded-2xl p-6 sm:p-8 lg:col-span-7 ${
                            isHighlighted ? 'deva-highlight-target' : ''
                        }`}
                        style={{ backgroundColor: 'var(--bg-surface)' }}
                    >
                        <h2 className="flex items-center gap-2 text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                            <Mail className="h-5 w-5" style={{ color: 'var(--accent)' }} />
                            <span>{dict.contact.formHeading}</span>
                        </h2>

                        {flash.success && (
                            <div
                                role="status"
                                className="mt-4 rounded-lg border p-3.5 text-sm"
                                style={{
                                    backgroundColor: 'var(--accent-muted)',
                                    borderColor: 'var(--accent)',
                                    color: 'var(--text-primary)',
                                }}
                            >
                                {flash.success}
                            </div>
                        )}

                        {flash.error && (
                            <div
                                role="alert"
                                className="mt-4 rounded-lg border p-3.5 text-sm"
                                style={{
                                    backgroundColor: 'var(--bg-panel)',
                                    borderColor: 'var(--status-error)',
                                    color: 'var(--status-error)',
                                }}
                            >
                                {flash.error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
                            {/* Honeypot anti-spam field */}
                            <div className="sr-only" aria-hidden="true">
                                <label htmlFor="contact-website">Website</label>
                                <input
                                    id="contact-website"
                                    type="text"
                                    tabIndex={-1}
                                    autoComplete="off"
                                    value={form.data.website}
                                    onChange={(e) => form.setData('website', e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                <div>
                                    <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                                        {dict.contact.nameLabel}
                                    </label>
                                    <input
                                        id="contact-name"
                                        type="text"
                                        value={form.data.name}
                                        onChange={(e) => form.setData('name', e.target.value)}
                                        placeholder={dict.contact.namePlaceholder}
                                        aria-invalid={Boolean(mergedError('name'))}
                                        className="min-h-11 w-full rounded-lg border px-3 text-sm"
                                        style={{
                                            backgroundColor: 'var(--bg-canvas)',
                                            borderColor: mergedError('name') ? 'var(--status-error)' : 'var(--border-strong)',
                                            color: 'var(--text-primary)',
                                        }}
                                    />
                                    {mergedError('name') && (
                                        <p className="mt-1 text-xs" style={{ color: 'var(--status-error)' }}>
                                            {mergedError('name')}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                                        {dict.contact.emailLabel}
                                    </label>
                                    <input
                                        id="contact-email"
                                        type="email"
                                        value={form.data.email}
                                        onChange={(e) => form.setData('email', e.target.value)}
                                        placeholder={dict.contact.emailPlaceholder}
                                        aria-invalid={Boolean(mergedError('email'))}
                                        className="min-h-11 w-full rounded-lg border px-3 text-sm"
                                        style={{
                                            backgroundColor: 'var(--bg-canvas)',
                                            borderColor: mergedError('email') ? 'var(--status-error)' : 'var(--border-strong)',
                                            color: 'var(--text-primary)',
                                        }}
                                    />
                                    {mergedError('email') && (
                                        <p className="mt-1 text-xs" style={{ color: 'var(--status-error)' }}>
                                            {mergedError('email')}
                                        </p>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label htmlFor="contact-subject" className="mb-1.5 block text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                                    {dict.contact.subjectLabel}
                                </label>
                                <input
                                    id="contact-subject"
                                    type="text"
                                    value={form.data.subject}
                                    onChange={(e) => form.setData('subject', e.target.value)}
                                    placeholder={dict.contact.subjectPlaceholder}
                                    aria-invalid={Boolean(mergedError('subject'))}
                                    className="min-h-11 w-full rounded-lg border px-3 text-sm"
                                    style={{
                                        backgroundColor: 'var(--bg-canvas)',
                                        borderColor: mergedError('subject') ? 'var(--status-error)' : 'var(--border-strong)',
                                        color: 'var(--text-primary)',
                                    }}
                                />
                                {mergedError('subject') && (
                                    <p className="mt-1 text-xs" style={{ color: 'var(--status-error)' }}>
                                        {mergedError('subject')}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                                    {dict.contact.messageLabel}
                                </label>
                                <textarea
                                    id="contact-message"
                                    rows={4}
                                    value={form.data.message}
                                    onChange={(e) => form.setData('message', e.target.value)}
                                    placeholder={dict.contact.messagePlaceholder}
                                    aria-invalid={Boolean(mergedError('message'))}
                                    className="w-full rounded-lg border p-3 text-sm"
                                    style={{
                                        backgroundColor: 'var(--bg-canvas)',
                                        borderColor: mergedError('message') ? 'var(--status-error)' : 'var(--border-strong)',
                                        color: 'var(--text-primary)',
                                    }}
                                />
                                {mergedError('message') && (
                                    <p className="mt-1 text-xs" style={{ color: 'var(--status-error)' }}>
                                        {mergedError('message')}
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={form.processing}
                                className="min-h-11 w-full rounded-lg px-6 text-sm font-semibold transition-opacity disabled:opacity-60 sm:w-auto"
                                style={{
                                    backgroundColor: 'var(--accent-solid)',
                                    color: 'var(--accent-solid-ink)',
                                }}
                            >
                                {form.processing ? dict.contact.submitting : dict.contact.submit}
                            </button>
                        </form>
                    </section>
                </div>
            </div>
        </>
    );
}

Contact.layout = (page: React.ReactNode) => <PublicLayout>{page}</PublicLayout>;

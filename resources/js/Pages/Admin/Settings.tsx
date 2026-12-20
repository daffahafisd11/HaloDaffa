import { Head, router, useForm } from '@inertiajs/react';
import { Trash2 } from 'lucide-react';
import React from 'react';
import { AdminLayout } from '@/components/AdminLayout';
import { FormErrorsAlert } from '@/components/FormErrorsAlert';
import { useLocale } from '@/hooks/useLocale';

interface SettingsProps {
    settings: Array<{ id: number; key: string; value_id: string | null; value_en: string | null; group: string }>;
    socialLinks: Array<{ id: number; platform: string; label: string; url: string; icon: string; sort_order: number; is_active: boolean }>;
    translations: Array<{ id: number; group: string; key: string; text_id: string; text_en: string }>;
    devaDialogues: Array<{ id: number; key: string; context: string; text_id: string; text_en: string; state: string; is_active: boolean }>;
}

export default function AdminSettings({ settings, socialLinks, translations, devaDialogues }: SettingsProps) {
    const { locale } = useLocale();
    const isEn = locale === 'en';

    const settingsForm = useForm({
        settings: settings.map((s) => ({
            id: s.id,
            key: s.key,
            value_id: s.value_id ?? '',
            value_en: s.value_en ?? '',
        })),
    });

    const socialForm = useForm({
        platform: '',
        label: '',
        url: '',
        icon: 'link',
        sort_order: socialLinks.length + 1,
        is_active: true,
    });

    const inputStyle = {
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-strong)',
        color: 'var(--text-primary)',
    };

    return (
        <>
            <Head title={`${isEn ? 'Settings & Deva' : 'Pengaturan & Deva'} — HaloDaffa Admin`} />
            <div className="space-y-8">
                <h1 className="text-2xl font-bold">{isEn ? 'Website Settings, Social Links & Deva' : 'Pengaturan Situs, Tautan & Deva'}</h1>

                {/* Website Settings */}
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        settingsForm.put('/admin/settings');
                    }}
                    className="space-y-4 rounded-xl border p-5"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                    <h2 className="text-base font-bold">{isEn ? 'Website & SEO Settings' : 'Pengaturan Website & SEO'}</h2>
                    <FormErrorsAlert errors={settingsForm.errors} />
                    {settingsForm.data.settings.map((item, idx) => (
                        <div key={item.id} className="grid grid-cols-1 gap-3 border-t pt-3 sm:grid-cols-3" style={{ borderColor: 'var(--border-subtle)' }}>
                            <span className="font-mono text-xs self-center" style={{ color: 'var(--accent)' }}>
                                {item.key}
                            </span>
                            <input
                                type="text"
                                value={item.value_id}
                                onChange={(e) => {
                                    const copy = [...settingsForm.data.settings];
                                    copy[idx].value_id = e.target.value;
                                    settingsForm.setData('settings', copy);
                                }}
                                placeholder="Value (ID)"
                                className="min-h-10 rounded-lg border px-3 text-xs"
                                style={inputStyle}
                            />
                            <input
                                type="text"
                                value={item.value_en}
                                onChange={(e) => {
                                    const copy = [...settingsForm.data.settings];
                                    copy[idx].value_en = e.target.value;
                                    settingsForm.setData('settings', copy);
                                }}
                                placeholder="Value (EN)"
                                className="min-h-10 rounded-lg border px-3 text-xs"
                                style={inputStyle}
                            />
                        </div>
                    ))}
                    <button
                        type="submit"
                        className="min-h-10 rounded-lg px-5 text-xs font-semibold"
                        style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-solid-ink)' }}
                    >
                        {isEn ? 'Save Settings' : 'Simpan Pengaturan'}
                    </button>
                </form>

                {/* Social Links */}
                <section
                    className="space-y-4 rounded-xl border p-5"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                    <h2 className="text-base font-bold">{isEn ? 'Social Links' : 'Tautan Sosial'}</h2>
                    <FormErrorsAlert errors={socialForm.errors} />
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            socialForm.post('/admin/social-links', { onSuccess: () => socialForm.reset() });
                        }}
                        className="grid grid-cols-1 gap-3 sm:grid-cols-4"
                    >
                        <input
                            type="text"
                            required
                            placeholder="Platform (e.g. github)"
                            value={socialForm.data.platform}
                            onChange={(e) => socialForm.setData('platform', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-xs"
                            style={inputStyle}
                        />
                        <input
                            type="text"
                            required
                            placeholder="Label"
                            value={socialForm.data.label}
                            onChange={(e) => socialForm.setData('label', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-xs"
                            style={inputStyle}
                        />
                        <input
                            type="text"
                            required
                            placeholder="URL / mailto:"
                            value={socialForm.data.url}
                            onChange={(e) => socialForm.setData('url', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-xs"
                            style={inputStyle}
                        />
                        <button
                            type="submit"
                            className="min-h-10 rounded-lg px-4 text-xs font-semibold"
                            style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-solid-ink)' }}
                        >
                            {isEn ? 'Add Link' : 'Tambah Tautan'}
                        </button>
                    </form>

                    <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                        {socialLinks.map((link) => (
                            <div key={link.id} className="flex items-center justify-between py-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
                                <div>
                                    <span className="font-mono text-xs font-bold" style={{ color: 'var(--accent)' }}>
                                        {link.platform}
                                    </span>{' '}
                                    <span className="text-sm">{link.label}</span>
                                    <p className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                                        {link.url}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => router.delete(`/admin/social-links/${link.id}`)}
                                    className="p-2"
                                    style={{ color: 'var(--status-error)' }}
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Bilingual Translations */}
                <section
                    className="space-y-4 rounded-xl border p-5"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                    <h2 className="text-base font-bold">{isEn ? 'Bilingual Content Overrides' : 'Konten Terjemahan Database'}</h2>
                    <div className="space-y-3">
                        {translations.map((tr) => (
                            <TranslationRow key={tr.id} item={tr} inputStyle={inputStyle} />
                        ))}
                    </div>
                </section>

                {/* Deva Dialogues */}
                <section
                    className="space-y-4 rounded-xl border p-5"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                    <h2 className="text-base font-bold">{isEn ? 'Deva Companion Dialogues' : 'Konfigurasi Dialog Deva'}</h2>
                    <div className="space-y-3">
                        {devaDialogues.map((d) => (
                            <DevaDialogueRow key={d.id} item={d} inputStyle={inputStyle} />
                        ))}
                    </div>
                </section>
            </div>
        </>
    );
}

function TranslationRow({
    item,
    inputStyle,
}: {
    item: { id: number; group: string; key: string; text_id: string; text_en: string };
    inputStyle: React.CSSProperties;
}) {
    const form = useForm({ text_id: item.text_id, text_en: item.text_en });

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                form.put(`/admin/translations/${item.id}`, { preserveScroll: true });
            }}
            className="space-y-2 border-t pt-3"
            style={{ borderColor: 'var(--border-subtle)' }}
        >
            <FormErrorsAlert errors={form.errors} />
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                <span className="font-mono text-xs self-center sm:col-span-2" style={{ color: 'var(--accent)' }}>
                    {item.group}.{item.key}
                </span>
                <input
                    type="text"
                    required
                    value={form.data.text_id}
                    onChange={(e) => form.setData('text_id', e.target.value)}
                    className="min-h-9 rounded-lg border px-2.5 text-xs sm:col-span-4"
                    style={inputStyle}
                />
                <input
                    type="text"
                    required
                    value={form.data.text_en}
                    onChange={(e) => form.setData('text_en', e.target.value)}
                    className="min-h-9 rounded-lg border px-2.5 text-xs sm:col-span-4"
                    style={inputStyle}
                />
                <button
                    type="submit"
                    className="min-h-9 rounded-lg px-3 text-xs font-semibold sm:col-span-2"
                    style={{ backgroundColor: 'var(--bg-panel)' }}
                >
                    Save
                </button>
            </div>
        </form>
    );
}

function DevaDialogueRow({
    item,
    inputStyle,
}: {
    item: { id: number; key: string; context: string; text_id: string; text_en: string; state: string; is_active: boolean };
    inputStyle: React.CSSProperties;
}) {
    const form = useForm({
        text_id: item.text_id,
        text_en: item.text_en,
        state: item.state,
        is_active: item.is_active,
    });

    return (
        <form
            onSubmit={(e) => {
                e.preventDefault();
                form.put(`/admin/deva-dialogues/${item.id}`, { preserveScroll: true });
            }}
            className="space-y-2 border-t pt-3"
            style={{ borderColor: 'var(--border-subtle)' }}
        >
            <FormErrorsAlert errors={form.errors} />
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-12">
                <span className="font-mono text-xs self-center sm:col-span-2" style={{ color: 'var(--accent)' }}>
                    {item.context}
                </span>
                <input
                    type="text"
                    required
                    value={form.data.text_id}
                    onChange={(e) => form.setData('text_id', e.target.value)}
                    className="min-h-9 rounded-lg border px-2.5 text-xs sm:col-span-4"
                    style={inputStyle}
                />
                <input
                    type="text"
                    required
                    value={form.data.text_en}
                    onChange={(e) => form.setData('text_en', e.target.value)}
                    className="min-h-9 rounded-lg border px-2.5 text-xs sm:col-span-4"
                    style={inputStyle}
                />
                <button
                    type="submit"
                    className="min-h-9 rounded-lg px-3 text-xs font-semibold sm:col-span-2"
                    style={{ backgroundColor: 'var(--bg-panel)' }}
                >
                    Update
                </button>
            </div>
        </form>
    );
}

AdminSettings.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

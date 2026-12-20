import { Head, useForm } from '@inertiajs/react';
import React from 'react';
import { AdminLayout } from '@/components/AdminLayout';
import { FormErrorsAlert } from '@/components/FormErrorsAlert';
import { useLocale } from '@/hooks/useLocale';
import { ProfileRecord } from '@/types/portfolio';

export default function AdminProfile({ profile }: { profile: ProfileRecord }) {
    const { locale } = useLocale();
    const isEn = locale === 'en';
    const [learningText, setLearningText] = React.useState((profile.currently_learning ?? []).join('\n'));

    const form = useForm({
        brand_name: profile.brand_name,
        owner_name: profile.owner_name,
        handle: profile.handle,
        location: profile.location,
        role_id: profile.role_id,
        role_en: profile.role_en,
        headline_id: profile.headline_id,
        headline_en: profile.headline_en,
        summary_id: profile.summary_id,
        summary_en: profile.summary_en,
        bio_id: profile.bio_id,
        bio_en: profile.bio_en,
        backend_focus_id: profile.backend_focus_id,
        backend_focus_en: profile.backend_focus_en,
        fullstack_interest_id: profile.fullstack_interest_id,
        fullstack_interest_en: profile.fullstack_interest_en,
        thinking_style_id: profile.thinking_style_id,
        thinking_style_en: profile.thinking_style_en,
        currently_learning: profile.currently_learning ?? [],
        career_goal_id: profile.career_goal_id,
        career_goal_en: profile.career_goal_en,
        workstation_profile: (profile.workstation_profile ?? {}) as Record<string, string>,
        avatar: null as File | null,
        remove_avatar: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.transform((data) => ({
            ...data,
            currently_learning: learningText.split('\n').map((s) => s.trim()).filter(Boolean),
        }));
        form.post('/admin/profile', { forceFormData: true });
    };

    const inputStyle = {
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-strong)',
        color: 'var(--text-primary)',
    };

    return (
        <>
            <Head title={`${isEn ? 'Profile & About' : 'Profil & Tentang'} — HaloDaffa Admin`} />
            <div className="space-y-6">
                <h1 className="text-2xl font-bold">{isEn ? 'Profile & About Management' : 'Kelola Profil & Tentang'}</h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-6 rounded-xl border p-6"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                    <FormErrorsAlert errors={form.errors} />
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <div>
                            <label className="mb-1 block text-xs font-semibold">Brand Name</label>
                            <input
                                type="text"
                                value={form.data.brand_name}
                                onChange={(e) => form.setData('brand_name', e.target.value)}
                                className="min-h-10 w-full rounded-lg border px-3 text-sm"
                                style={inputStyle}
                            />
                        </div>
                        <div>
                            <label className="mb-1 block text-xs font-semibold">Owner Name</label>
                            <input
                                type="text"
                                value={form.data.owner_name}
                                onChange={(e) => form.setData('owner_name', e.target.value)}
                                className="min-h-10 w-full rounded-lg border px-3 text-sm"
                                style={inputStyle}
                            />
                        </div>
                        <div>
                            <label className="mb-1 block text-xs font-semibold">Handle</label>
                            <input
                                type="text"
                                value={form.data.handle}
                                onChange={(e) => form.setData('handle', e.target.value)}
                                className="min-h-10 w-full rounded-lg border px-3 text-sm"
                                style={inputStyle}
                            />
                        </div>
                        <div>
                            <label className="mb-1 block text-xs font-semibold">Location</label>
                            <input
                                type="text"
                                value={form.data.location}
                                onChange={(e) => form.setData('location', e.target.value)}
                                className="min-h-10 w-full rounded-lg border px-3 text-sm"
                                style={inputStyle}
                            />
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 border-t pt-4" style={{ borderColor: 'var(--border-subtle)' }}>
                        {profile.avatar_path && (
                            <img src={profile.avatar_path} alt="Avatar" className="h-16 w-20 rounded-lg object-cover" />
                        )}
                        <div className="space-y-2">
                            <label className="block text-xs font-semibold">{isEn ? 'Profile Image (JPG/PNG/WEBP max 4MB)' : 'Foto Profil (JPG/PNG/WEBP maks 4MB)'}</label>
                            <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                onChange={(e) => form.setData('avatar', e.target.files?.[0] ?? null)}
                                className="text-xs"
                            />
                            <label className="flex items-center gap-2 text-xs">
                                <input
                                    type="checkbox"
                                    checked={form.data.remove_avatar}
                                    onChange={(e) => form.setData('remove_avatar', e.target.checked)}
                                />
                                <span>{isEn ? 'Reset to default slot image' : 'Kembalikan ke gambar slot default'}</span>
                            </label>
                        </div>
                    </div>

                    {[
                        { label: 'Role', keyId: 'role_id' as const, keyEn: 'role_en' as const, rows: 1 },
                        { label: 'Hero Headline', keyId: 'headline_id' as const, keyEn: 'headline_en' as const, rows: 2 },
                        { label: 'Summary', keyId: 'summary_id' as const, keyEn: 'summary_en' as const, rows: 3 },
                        { label: 'Biography', keyId: 'bio_id' as const, keyEn: 'bio_en' as const, rows: 3 },
                        { label: 'Backend Focus', keyId: 'backend_focus_id' as const, keyEn: 'backend_focus_en' as const, rows: 2 },
                        { label: 'Full-Stack Interest', keyId: 'fullstack_interest_id' as const, keyEn: 'fullstack_interest_en' as const, rows: 2 },
                        { label: 'Engineering Thinking', keyId: 'thinking_style_id' as const, keyEn: 'thinking_style_en' as const, rows: 2 },
                        { label: 'Career Goal', keyId: 'career_goal_id' as const, keyEn: 'career_goal_en' as const, rows: 2 },
                    ].map((field) => (
                        <div key={field.keyId} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div>
                                <label className="mb-1 block text-xs font-semibold">{field.label} (ID)</label>
                                <textarea
                                    rows={field.rows}
                                    value={form.data[field.keyId]}
                                    onChange={(e) => form.setData(field.keyId, e.target.value)}
                                    className="w-full rounded-lg border p-2.5 text-sm"
                                    style={inputStyle}
                                />
                            </div>
                            <div>
                                <label className="mb-1 block text-xs font-semibold">{field.label} (EN)</label>
                                <textarea
                                    rows={field.rows}
                                    value={form.data[field.keyEn]}
                                    onChange={(e) => form.setData(field.keyEn, e.target.value)}
                                    className="w-full rounded-lg border p-2.5 text-sm"
                                    style={inputStyle}
                                />
                            </div>
                        </div>
                    ))}

                    <div>
                        <label className="mb-1 block text-xs font-semibold">
                            {isEn ? 'Currently Learning (one per line)' : 'Sedang Dipelajari (satu per baris)'}
                        </label>
                        <textarea
                            rows={4}
                            value={learningText}
                            onChange={(e) => setLearningText(e.target.value)}
                            className="w-full rounded-lg border p-2.5 font-mono text-xs"
                            style={inputStyle}
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={form.processing}
                        className="min-h-11 rounded-lg px-6 text-sm font-semibold"
                        style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-solid-ink)' }}
                    >
                        {form.processing ? (isEn ? 'Saving...' : 'Menyimpan...') : isEn ? 'Save Profile' : 'Simpan Profil'}
                    </button>
                </form>
            </div>
        </>
    );
}

AdminProfile.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

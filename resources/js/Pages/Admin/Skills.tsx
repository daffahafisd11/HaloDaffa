import { Head, router, useForm } from '@inertiajs/react';
import { Trash2 } from 'lucide-react';
import React from 'react';
import { AdminLayout } from '@/components/AdminLayout';
import { FormErrorsAlert } from '@/components/FormErrorsAlert';
import { useLocale } from '@/hooks/useLocale';
import { SkillCategoryRecord } from '@/types/portfolio';

export default function AdminSkills({ categories }: { categories: SkillCategoryRecord[] }) {
    const { locale } = useLocale();
    const isEn = locale === 'en';

    const catForm = useForm({
        name_id: '',
        name_en: '',
        slug: '',
        sort_order: categories.length + 1,
        is_active: true,
    });

    const skillForm = useForm({
        skill_category_id: categories[0]?.id ?? 1,
        name: '',
        icon: 'code',
        description_id: '',
        description_en: '',
        proficiency_label_id: '',
        proficiency_label_en: '',
        sort_order: 1,
        is_active: true,
    });

    const inputStyle = {
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-strong)',
        color: 'var(--text-primary)',
    };

    const deleteCategory = (id: number) => {
        if (window.confirm(isEn ? 'Delete this category and its skills?' : 'Hapus kategori ini beserta keahliannya?')) {
            router.delete(`/admin/skill-categories/${id}`);
        }
    };

    const deleteSkill = (id: number) => {
        if (window.confirm(isEn ? 'Delete this skill?' : 'Hapus keahlian ini?')) {
            router.delete(`/admin/skills/${id}`);
        }
    };

    return (
        <>
            <Head title={`${isEn ? 'Skills' : 'Keahlian'} — HaloDaffa Admin`} />
            <div className="space-y-8">
                <h1 className="text-2xl font-bold">{isEn ? 'Skills & Categories' : 'Kelola Keahlian & Kategori'}</h1>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            catForm.post('/admin/skill-categories', { onSuccess: () => catForm.reset() });
                        }}
                        className="space-y-3 rounded-xl border p-5"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                    >
                        <h2 className="text-base font-bold">{isEn ? 'Add Skill Category' : 'Tambah Kategori'}</h2>
                        <FormErrorsAlert errors={catForm.errors} />
                        <input
                            type="text"
                            placeholder="Nama Kategori (ID)"
                            required
                            value={catForm.data.name_id}
                            onChange={(e) => catForm.setData('name_id', e.target.value)}
                            className="min-h-10 w-full rounded-lg border px-3 text-sm"
                            style={inputStyle}
                        />
                        <input
                            type="text"
                            placeholder="Category Name (EN)"
                            required
                            value={catForm.data.name_en}
                            onChange={(e) => catForm.setData('name_en', e.target.value)}
                            className="min-h-10 w-full rounded-lg border px-3 text-sm"
                            style={inputStyle}
                        />
                        <input
                            type="text"
                            placeholder="Slug (optional)"
                            value={catForm.data.slug}
                            onChange={(e) => catForm.setData('slug', e.target.value)}
                            className="min-h-10 w-full rounded-lg border px-3 font-mono text-xs"
                            style={inputStyle}
                        />
                        <button
                            type="submit"
                            className="min-h-10 rounded-lg px-4 text-xs font-semibold"
                            style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-solid-ink)' }}
                        >
                            {isEn ? 'Save Category' : 'Simpan Kategori'}
                        </button>
                    </form>

                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            skillForm.post('/admin/skills', { onSuccess: () => skillForm.reset('name', 'description_id', 'description_en') });
                        }}
                        className="space-y-3 rounded-xl border p-5"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                    >
                        <h2 className="text-base font-bold">{isEn ? 'Add Skill' : 'Tambah Keahlian'}</h2>
                        <FormErrorsAlert errors={skillForm.errors} />
                        <div className="grid grid-cols-2 gap-3">
                            <select
                                value={skillForm.data.skill_category_id}
                                onChange={(e) => skillForm.setData('skill_category_id', Number(e.target.value))}
                                className="min-h-10 rounded-lg border px-3 text-sm"
                                style={inputStyle}
                            >
                                {categories.map((c) => (
                                    <option key={c.id} value={c.id}>
                                        {isEn ? c.name_en : c.name_id}
                                    </option>
                                ))}
                            </select>
                            <select
                                value={skillForm.data.icon}
                                onChange={(e) => skillForm.setData('icon', e.target.value)}
                                className="min-h-10 rounded-lg border px-3 text-sm"
                                style={inputStyle}
                            >
                                {['code', 'server', 'database', 'shield', 'terminal', 'layout', 'check-circle', 'cpu'].map((ic) => (
                                    <option key={ic} value={ic}>
                                        {ic}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <input
                            type="text"
                            placeholder="Skill Name (e.g. Laravel)"
                            required
                            value={skillForm.data.name}
                            onChange={(e) => skillForm.setData('name', e.target.value)}
                            className="min-h-10 w-full rounded-lg border px-3 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            placeholder="Deskripsi (ID)"
                            required
                            value={skillForm.data.description_id}
                            onChange={(e) => skillForm.setData('description_id', e.target.value)}
                            className="w-full rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            placeholder="Description (EN)"
                            required
                            value={skillForm.data.description_en}
                            onChange={(e) => skillForm.setData('description_en', e.target.value)}
                            className="w-full rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <button
                            type="submit"
                            className="min-h-10 rounded-lg px-4 text-xs font-semibold"
                            style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-solid-ink)' }}
                        >
                            {isEn ? 'Add Skill' : 'Tambah Keahlian'}
                        </button>
                    </form>
                </div>

                <div className="space-y-4">
                    {categories.map((cat) => (
                        <section
                            key={cat.id}
                            className="rounded-xl border p-5"
                            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                        >
                            <div className="mb-3 flex items-center justify-between">
                                <h3 className="text-base font-bold">
                                    {cat.name_id} / {cat.name_en}
                                </h3>
                                <button
                                    type="button"
                                    onClick={() => deleteCategory(cat.id)}
                                    className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs"
                                    style={{ color: 'var(--status-error)' }}
                                >
                                    <Trash2 className="h-3.5 w-3.5" />
                                    <span>{isEn ? 'Delete Category' : 'Hapus Kategori'}</span>
                                </button>
                            </div>
                            <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                                {cat.skills.map((s) => (
                                    <div key={s.id} className="flex items-center justify-between gap-4 py-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
                                        <div>
                                            <p className="text-sm font-semibold">{s.name}</p>
                                            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                                                {isEn ? s.description_en : s.description_id}
                                            </p>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => deleteSkill(s.id)}
                                            aria-label={`Delete ${s.name}`}
                                            className="rounded p-2"
                                            style={{ color: 'var(--status-error)' }}
                                        >
                                            <Trash2 className="h-4 w-4" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </section>
                    ))}
                </div>
            </div>
        </>
    );
}

AdminSkills.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

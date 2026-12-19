import { Head, router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { AdminLayout } from '@/components/AdminLayout';
import { FormErrorsAlert } from '@/components/FormErrorsAlert';
import { useLocale } from '@/hooks/useLocale';
import { ProjectRecord } from '@/types/portfolio';

export default function AdminProjects({ projects }: { projects: ProjectRecord[] }) {
    const { locale } = useLocale();
    const isEn = locale === 'en';
    const [editingId, setEditingId] = useState<number | null>(null);

    const form = useForm({
        title_id: '',
        title_en: '',
        slug: '',
        category: 'fullstack',
        status_id: 'Proyek Portofolio',
        status_en: 'Portfolio Project',
        short_description_id: '',
        short_description_en: '',
        full_description_id: '',
        full_description_en: '',
        problem_statement_id: '',
        problem_statement_en: '',
        objectives_id: [] as string[],
        objectives_en: [] as string[],
        features_id: [] as string[],
        features_en: [] as string[],
        architecture_overview_id: '',
        architecture_overview_en: '',
        database_overview_id: '',
        database_overview_en: '',
        challenges_id: '',
        challenges_en: '',
        solutions_id: '',
        solutions_en: '',
        tech_stack: ['PHP', 'Laravel', 'PostgreSQL'] as string[],
        repository_url: '',
        live_demo_url: '',
        year: '2026',
        is_featured: true,
        is_published: true,
        sort_order: projects.length + 1,
        cover_file: null as File | null,
        gallery_files: [] as File[],
    });

    const startEdit = (p: ProjectRecord) => {
        setEditingId(p.id);
        form.setData({
            title_id: p.title_id,
            title_en: p.title_en,
            slug: p.slug,
            category: p.category,
            status_id: p.status_id,
            status_en: p.status_en,
            short_description_id: p.short_description_id,
            short_description_en: p.short_description_en,
            full_description_id: p.full_description_id,
            full_description_en: p.full_description_en,
            problem_statement_id: p.problem_statement_id,
            problem_statement_en: p.problem_statement_en,
            objectives_id: p.objectives_id ?? [],
            objectives_en: p.objectives_en ?? [],
            features_id: p.features_id ?? [],
            features_en: p.features_en ?? [],
            architecture_overview_id: p.architecture_overview_id,
            architecture_overview_en: p.architecture_overview_en,
            database_overview_id: p.database_overview_id ?? '',
            database_overview_en: p.database_overview_en ?? '',
            challenges_id: p.challenges_id ?? '',
            challenges_en: p.challenges_en ?? '',
            solutions_id: p.solutions_id ?? '',
            solutions_en: p.solutions_en ?? '',
            tech_stack: p.tech_stack ?? [],
            repository_url: p.repository_url ?? '',
            live_demo_url: p.live_demo_url ?? '',
            year: p.year,
            is_featured: p.is_featured,
            is_published: p.is_published,
            sort_order: p.sort_order,
            cover_file: null,
            gallery_files: [],
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const resetForm = () => {
        setEditingId(null);
        form.reset();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = editingId ? `/admin/projects/${editingId}` : '/admin/projects';
        form.post(url, {
            forceFormData: true,
            onSuccess: () => resetForm(),
        });
    };

    const inputStyle = {
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-strong)',
        color: 'var(--text-primary)',
    };

    return (
        <>
            <Head title={`${isEn ? 'Projects' : 'Proyek'} — HaloDaffa Admin`} />
            <div className="space-y-8">
                <div className="flex items-center justify-between">
                    <h1 className="text-2xl font-bold">{isEn ? 'Projects Management' : 'Kelola Proyek'}</h1>
                    {editingId && (
                        <button
                            type="button"
                            onClick={resetForm}
                            className="inline-flex min-h-10 items-center gap-1 rounded-lg px-3 text-xs font-semibold"
                            style={{ backgroundColor: 'var(--bg-panel)' }}
                        >
                            <Plus className="h-3.5 w-3.5" />
                            <span>{isEn ? 'Create New' : 'Buat Proyek Baru'}</span>
                        </button>
                    )}
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4 rounded-xl border p-5"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                    <h2 className="text-base font-bold">
                        {editingId ? (isEn ? 'Edit Project' : 'Edit Proyek') : isEn ? 'Add Project' : 'Tambah Proyek'}
                    </h2>

                    <FormErrorsAlert errors={form.errors} />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <input
                            type="text"
                            required
                            placeholder="Judul (ID)"
                            value={form.data.title_id}
                            onChange={(e) => form.setData('title_id', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-sm"
                            style={inputStyle}
                        />
                        <input
                            type="text"
                            required
                            placeholder="Title (EN)"
                            value={form.data.title_en}
                            onChange={(e) => form.setData('title_en', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-sm"
                            style={inputStyle}
                        />
                        <input
                            type="text"
                            placeholder="Slug (auto if blank)"
                            value={form.data.slug}
                            onChange={(e) => form.setData('slug', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 font-mono text-xs"
                            style={inputStyle}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                        <select
                            value={form.data.category}
                            onChange={(e) => form.setData('category', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-sm"
                            style={inputStyle}
                        >
                            <option value="fullstack">fullstack</option>
                            <option value="backend">backend</option>
                            <option value="tooling">tooling</option>
                            <option value="experiment">experiment</option>
                        </select>
                        <input
                            type="text"
                            required
                            placeholder="Status (ID)"
                            value={form.data.status_id}
                            onChange={(e) => form.setData('status_id', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-sm"
                            style={inputStyle}
                        />
                        <input
                            type="text"
                            required
                            placeholder="Status (EN)"
                            value={form.data.status_en}
                            onChange={(e) => form.setData('status_en', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-sm"
                            style={inputStyle}
                        />
                        <input
                            type="text"
                            required
                            placeholder="Year"
                            value={form.data.year}
                            onChange={(e) => form.setData('year', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 font-mono text-sm"
                            style={inputStyle}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <textarea
                            rows={2}
                            required
                            placeholder="Short Description (ID)"
                            value={form.data.short_description_id}
                            onChange={(e) => form.setData('short_description_id', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            required
                            placeholder="Short Description (EN)"
                            value={form.data.short_description_en}
                            onChange={(e) => form.setData('short_description_en', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={3}
                            required
                            placeholder="Full Description (ID)"
                            value={form.data.full_description_id}
                            onChange={(e) => form.setData('full_description_id', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={3}
                            required
                            placeholder="Full Description (EN)"
                            value={form.data.full_description_en}
                            onChange={(e) => form.setData('full_description_en', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            required
                            placeholder="Problem Statement (ID)"
                            value={form.data.problem_statement_id}
                            onChange={(e) => form.setData('problem_statement_id', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            required
                            placeholder="Problem Statement (EN)"
                            value={form.data.problem_statement_en}
                            onChange={(e) => form.setData('problem_statement_en', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            required
                            placeholder="Architecture Overview (ID)"
                            value={form.data.architecture_overview_id}
                            onChange={(e) => form.setData('architecture_overview_id', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            required
                            placeholder="Architecture Overview (EN)"
                            value={form.data.architecture_overview_en}
                            onChange={(e) => form.setData('architecture_overview_en', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <input
                            type="text"
                            placeholder="Tech Stack (comma-separated)"
                            value={(form.data.tech_stack ?? []).join(', ')}
                            onChange={(e) =>
                                form.setData(
                                    'tech_stack',
                                    e.target.value.split(',').map((s) => s.trim()).filter(Boolean)
                                )
                            }
                            className="min-h-10 rounded-lg border px-3 text-xs font-mono"
                            style={inputStyle}
                        />
                        <input
                            type="url"
                            placeholder="Repository URL (optional)"
                            value={form.data.repository_url}
                            onChange={(e) => form.setData('repository_url', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-xs"
                            style={inputStyle}
                        />
                        <input
                            type="url"
                            placeholder="Live Demo URL (optional)"
                            value={form.data.live_demo_url}
                            onChange={(e) => form.setData('live_demo_url', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-xs"
                            style={inputStyle}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                            <label className="mb-1 block text-xs font-semibold">Cover Image</label>
                            <input
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                onChange={(e) => form.setData('cover_file', e.target.files?.[0] ?? null)}
                                className="text-xs"
                            />
                        </div>
                        <div>
                            <label className="mb-1 block text-xs font-semibold">Gallery Screenshots</label>
                            <input
                                type="file"
                                multiple
                                accept="image/png,image/jpeg,image/webp"
                                onChange={(e) =>
                                    form.setData('gallery_files', Array.from(e.target.files ?? []))
                                }
                                className="text-xs"
                            />
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-6">
                        <label className="flex items-center gap-2 text-xs">
                            <input
                                type="checkbox"
                                checked={form.data.is_featured}
                                onChange={(e) => form.setData('is_featured', e.target.checked)}
                            />
                            <span>Featured</span>
                        </label>
                        <label className="flex items-center gap-2 text-xs">
                            <input
                                type="checkbox"
                                checked={form.data.is_published}
                                onChange={(e) => form.setData('is_published', e.target.checked)}
                            />
                            <span>Published</span>
                        </label>
                    </div>

                    <button
                        type="submit"
                        disabled={form.processing}
                        className="min-h-11 rounded-lg px-6 text-sm font-semibold"
                        style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-solid-ink)' }}
                    >
                        {editingId ? (isEn ? 'Update Project' : 'Perbarui Proyek') : isEn ? 'Create Project' : 'Simpan Proyek'}
                    </button>
                </form>

                <div className="space-y-3">
                    {projects.map((p) => (
                        <article
                            key={p.id}
                            className="flex flex-col justify-between gap-4 rounded-xl border p-4 sm:flex-row sm:items-center"
                            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                        >
                            <div className="flex items-center gap-4">
                                {p.cover_image && (
                                    <img src={p.cover_image} alt={p.title_id} className="h-14 w-20 rounded-lg object-cover" />
                                )}
                                <div>
                                    <h3 className="text-base font-bold">
                                        {isEn ? p.title_en : p.title_id}
                                    </h3>
                                    <p className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                                        /{p.slug} • {p.category} • {p.is_published ? 'Published' : 'Draft'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => startEdit(p)}
                                    className="inline-flex min-h-9 items-center gap-1 rounded-lg px-3 text-xs font-semibold"
                                    style={{ backgroundColor: 'var(--bg-panel)' }}
                                >
                                    <Pencil className="h-3.5 w-3.5" />
                                    <span>Edit</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (window.confirm(isEn ? 'Delete this project?' : 'Hapus proyek ini?')) {
                                            router.delete(`/admin/projects/${p.id}`);
                                        }
                                    }}
                                    className="inline-flex min-h-9 items-center gap-1 rounded-lg px-3 text-xs font-semibold"
                                    style={{ color: 'var(--status-error)' }}
                                >
                                    <Trash2 className="h-3.5 w-3.5" />
                                    <span>{isEn ? 'Delete' : 'Hapus'}</span>
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </>
    );
}

AdminProjects.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

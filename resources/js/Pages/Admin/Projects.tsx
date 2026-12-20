import { Head, router, useForm } from '@inertiajs/react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { AdminLayout } from '@/components/AdminLayout';
import { FormErrorsAlert } from '@/components/FormErrorsAlert';
import { useLocale } from '@/hooks/useLocale';
import { ProjectRecord } from '@/types/portfolio';

const parseLines = (text: string): string[] =>
    text
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);

const parseCommaList = (text: string): string[] =>
    text
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

export default function AdminProjects({ projects }: { projects: ProjectRecord[] }) {
    const { locale } = useLocale();
    const isEn = locale === 'en';
    const [editingId, setEditingId] = useState<number | null>(null);
    const [fileInputKey, setFileInputKey] = useState(0);

    // Keep raw multi-line / comma-separated draft text in React state so Enter & spaces work naturally while typing
    const [objectivesIdText, setObjectivesIdText] = useState('');
    const [objectivesEnText, setObjectivesEnText] = useState('');
    const [featuresIdText, setFeaturesIdText] = useState('');
    const [featuresEnText, setFeaturesEnText] = useState('');
    const [techStackText, setTechStackText] = useState('PHP, Laravel, PostgreSQL');

    const editingProject = editingId ? projects.find((p) => p.id === editingId) ?? null : null;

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
        setObjectivesIdText((p.objectives_id ?? []).join('\n'));
        setObjectivesEnText((p.objectives_en ?? []).join('\n'));
        setFeaturesIdText((p.features_id ?? []).join('\n'));
        setFeaturesEnText((p.features_en ?? []).join('\n'));
        setTechStackText((p.tech_stack ?? []).join(', '));
        setFileInputKey((k) => k + 1);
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
            problem_statement_id: p.problem_statement_id ?? '',
            problem_statement_en: p.problem_statement_en ?? '',
            objectives_id: p.objectives_id ?? [],
            objectives_en: p.objectives_en ?? [],
            features_id: p.features_id ?? [],
            features_en: p.features_en ?? [],
            architecture_overview_id: p.architecture_overview_id ?? '',
            architecture_overview_en: p.architecture_overview_en ?? '',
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
        setObjectivesIdText('');
        setObjectivesEnText('');
        setFeaturesIdText('');
        setFeaturesEnText('');
        setTechStackText('PHP, Laravel, PostgreSQL');
        setFileInputKey((k) => k + 1);
        form.reset();
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = editingId ? `/admin/projects/${editingId}` : '/admin/projects';
        form.transform((data) => ({
            ...data,
            objectives_id: parseLines(objectivesIdText),
            objectives_en: parseLines(objectivesEnText),
            features_id: parseLines(featuresIdText),
            features_en: parseLines(featuresEnText),
            tech_stack: parseCommaList(techStackText),
        }));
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
                            placeholder={isEn ? 'Problem Statement (ID, optional)' : 'Latar Masalah (ID, opsional)'}
                            value={form.data.problem_statement_id}
                            onChange={(e) => form.setData('problem_statement_id', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            placeholder="Problem Statement (EN, optional)"
                            value={form.data.problem_statement_en}
                            onChange={(e) => form.setData('problem_statement_en', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <div>
                            <label className="mb-1 block text-xs font-semibold">
                                {isEn ? 'Objectives (ID, optional — one per line)' : 'Tujuan Proyek (ID, opsional — satu per baris)'}
                            </label>
                            <textarea
                                rows={3}
                                placeholder={isEn ? 'One objective per line (optional)' : 'Tulis 1 tujuan per baris (opsional)'}
                                value={objectivesIdText}
                                onChange={(e) => setObjectivesIdText(e.target.value)}
                                className="w-full rounded-lg border p-2.5 text-sm"
                                style={inputStyle}
                            />
                        </div>
                        <div>
                            <label className="mb-1 block text-xs font-semibold">
                                Objectives (EN, optional — one per line)
                            </label>
                            <textarea
                                rows={3}
                                placeholder="One objective per line (optional)"
                                value={objectivesEnText}
                                onChange={(e) => setObjectivesEnText(e.target.value)}
                                className="w-full rounded-lg border p-2.5 text-sm"
                                style={inputStyle}
                            />
                        </div>
                        <div>
                            <label className="mb-1 block text-xs font-semibold">
                                {isEn ? 'Key Features (ID, optional — one per line)' : 'Fitur Utama (ID, opsional — satu per baris)'}
                            </label>
                            <textarea
                                rows={3}
                                placeholder={isEn ? 'One feature per line (optional)' : 'Tulis 1 fitur utama per baris (opsional)'}
                                value={featuresIdText}
                                onChange={(e) => setFeaturesIdText(e.target.value)}
                                className="w-full rounded-lg border p-2.5 text-sm"
                                style={inputStyle}
                            />
                        </div>
                        <div>
                            <label className="mb-1 block text-xs font-semibold">
                                Key Features (EN, optional — one per line)
                            </label>
                            <textarea
                                rows={3}
                                placeholder="One feature per line (optional)"
                                value={featuresEnText}
                                onChange={(e) => setFeaturesEnText(e.target.value)}
                                className="w-full rounded-lg border p-2.5 text-sm"
                                style={inputStyle}
                            />
                        </div>
                        <textarea
                            rows={2}
                            placeholder={isEn ? 'Architecture Overview (ID, optional)' : 'Arsitektur Teknis (ID, opsional)'}
                            value={form.data.architecture_overview_id}
                            onChange={(e) => form.setData('architecture_overview_id', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            placeholder="Architecture Overview (EN, optional)"
                            value={form.data.architecture_overview_en}
                            onChange={(e) => form.setData('architecture_overview_en', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            placeholder={isEn ? 'Database Overview (ID, optional)' : 'Ringkasan Database (ID, opsional)'}
                            value={form.data.database_overview_id}
                            onChange={(e) => form.setData('database_overview_id', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            placeholder="Database Overview (EN, optional)"
                            value={form.data.database_overview_en}
                            onChange={(e) => form.setData('database_overview_en', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            placeholder={isEn ? 'Challenges (ID, optional)' : 'Tantangan (ID, opsional)'}
                            value={form.data.challenges_id}
                            onChange={(e) => form.setData('challenges_id', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            placeholder="Challenges (EN, optional)"
                            value={form.data.challenges_en}
                            onChange={(e) => form.setData('challenges_en', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            placeholder={isEn ? 'Solutions (ID, optional)' : 'Solusi (ID, opsional)'}
                            value={form.data.solutions_id}
                            onChange={(e) => form.setData('solutions_id', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            placeholder="Solutions (EN, optional)"
                            value={form.data.solutions_en}
                            onChange={(e) => form.setData('solutions_en', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <input
                            type="text"
                            placeholder="Tech Stack (comma-separated, optional)"
                            value={techStackText}
                            onChange={(e) => setTechStackText(e.target.value)}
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
                            {editingProject?.cover_image && (
                                <img
                                    src={editingProject.cover_image}
                                    alt={editingProject.title_id}
                                    className="mb-2 h-16 w-28 rounded-lg border object-cover"
                                    style={{ borderColor: 'var(--border-subtle)' }}
                                />
                            )}
                            <input
                                key={`cover-${fileInputKey}`}
                                type="file"
                                accept="image/png,image/jpeg,image/webp"
                                onChange={(e) => form.setData('cover_file', e.target.files?.[0] ?? null)}
                                className="text-xs"
                            />
                        </div>
                        <div>
                            <label className="mb-1 block text-xs font-semibold">Gallery Screenshots</label>
                            <input
                                key={`gallery-${fileInputKey}`}
                                type="file"
                                multiple
                                accept="image/png,image/jpeg,image/webp"
                                onChange={(e) =>
                                    form.setData('gallery_files', Array.from(e.target.files ?? []))
                                }
                                className="text-xs"
                            />
                            {editingProject?.images && editingProject.images.length > 0 && (
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {editingProject.images.map((img) => (
                                        <div
                                            key={img.id}
                                            className="flex items-center gap-2 rounded-lg border p-1.5"
                                            style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-canvas)' }}
                                        >
                                            <img src={img.image_path} alt="" className="h-10 w-14 rounded object-cover" />
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    if (window.confirm(isEn ? 'Remove this screenshot?' : 'Hapus screenshot ini?')) {
                                                        router.delete(`/admin/project-images/${img.id}`, { preserveScroll: true });
                                                    }
                                                }}
                                                className="rounded p-1 text-xs"
                                                style={{ color: 'var(--status-error)' }}
                                                aria-label="Delete screenshot"
                                            >
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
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

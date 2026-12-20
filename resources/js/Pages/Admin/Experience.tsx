import { Head, router, useForm } from '@inertiajs/react';
import { Pencil, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { AdminLayout } from '@/components/AdminLayout';
import { FormErrorsAlert } from '@/components/FormErrorsAlert';
import { useLocale } from '@/hooks/useLocale';
import { ExperienceRecord } from '@/types/portfolio';

export default function AdminExperience({ experiences }: { experiences: ExperienceRecord[] }) {
    const { locale } = useLocale();
    const isEn = locale === 'en';
    const [editingId, setEditingId] = useState<number | null>(null);
    const [respIdText, setRespIdText] = useState('');
    const [respEnText, setRespEnText] = useState('');
    const [techText, setTechText] = useState('');

    const form = useForm({
        position_id: '',
        position_en: '',
        organization: '',
        start_date: '',
        end_date: '',
        is_current: false,
        description_id: '',
        description_en: '',
        responsibilities_id: [] as string[],
        responsibilities_en: [] as string[],
        technologies: [] as string[],
        sort_order: experiences.length + 1,
        is_published: true,
    });

    const resetAll = () => {
        setEditingId(null);
        setRespIdText('');
        setRespEnText('');
        setTechText('');
        form.reset();
    };

    const startEdit = (exp: ExperienceRecord) => {
        setEditingId(exp.id);
        setRespIdText((exp.responsibilities_id ?? []).join('\n'));
        setRespEnText((exp.responsibilities_en ?? []).join('\n'));
        setTechText((exp.technologies ?? []).join(', '));
        form.setData({
            position_id: exp.position_id,
            position_en: exp.position_en,
            organization: exp.organization,
            start_date: exp.start_date,
            end_date: exp.end_date ?? '',
            is_current: exp.is_current,
            description_id: exp.description_id,
            description_en: exp.description_en,
            responsibilities_id: exp.responsibilities_id ?? [],
            responsibilities_en: exp.responsibilities_en ?? [],
            technologies: exp.technologies ?? [],
            sort_order: exp.sort_order,
            is_published: exp.is_published,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.transform((data) => ({
            ...data,
            responsibilities_id: respIdText.split('\n').map((s) => s.trim()).filter(Boolean),
            responsibilities_en: respEnText.split('\n').map((s) => s.trim()).filter(Boolean),
            technologies: techText.split(',').map((s) => s.trim()).filter(Boolean),
        }));
        if (editingId) {
            form.put(`/admin/experience/${editingId}`, {
                onSuccess: resetAll,
            });
        } else {
            form.post('/admin/experience', { onSuccess: resetAll });
        }
    };

    const inputStyle = {
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-strong)',
        color: 'var(--text-primary)',
    };

    return (
        <>
            <Head title={`${isEn ? 'Experience' : 'Pengalaman'} — HaloDaffa Admin`} />
            <div className="space-y-8">
                <h1 className="text-2xl font-bold">{isEn ? 'Experience Management' : 'Kelola Pengalaman'}</h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4 rounded-xl border p-5"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                    <h2 className="text-base font-bold">
                        {editingId ? (isEn ? 'Edit Experience' : 'Edit Pengalaman') : isEn ? 'Add Experience' : 'Tambah Pengalaman'}
                    </h2>

                    <FormErrorsAlert errors={form.errors} />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <input
                            type="text"
                            required
                            placeholder="Posisi (ID)"
                            value={form.data.position_id}
                            onChange={(e) => form.setData('position_id', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-sm"
                            style={inputStyle}
                        />
                        <input
                            type="text"
                            required
                            placeholder="Position (EN)"
                            value={form.data.position_en}
                            onChange={(e) => form.setData('position_en', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-sm"
                            style={inputStyle}
                        />
                        <input
                            type="text"
                            required
                            placeholder="Organization"
                            value={form.data.organization}
                            onChange={(e) => form.setData('organization', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-sm"
                            style={inputStyle}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <input
                            type="text"
                            required
                            placeholder="Start Date (e.g. 2025)"
                            value={form.data.start_date}
                            onChange={(e) => form.setData('start_date', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-sm"
                            style={inputStyle}
                        />
                        <input
                            type="text"
                            placeholder="End Date"
                            value={form.data.end_date}
                            onChange={(e) => form.setData('end_date', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-sm"
                            style={inputStyle}
                        />
                        <label className="flex items-center gap-2 text-xs">
                            <input
                                type="checkbox"
                                checked={form.data.is_current}
                                onChange={(e) => form.setData('is_current', e.target.checked)}
                            />
                            <span>{isEn ? 'Current Role' : 'Sedang Berjalan'}</span>
                        </label>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <textarea
                            rows={2}
                            required
                            placeholder="Description (ID)"
                            value={form.data.description_id}
                            onChange={(e) => form.setData('description_id', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            required
                            placeholder="Description (EN)"
                            value={form.data.description_en}
                            onChange={(e) => form.setData('description_en', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            placeholder={isEn ? 'Responsibilities (ID, optional — one per line)' : 'Tanggung Jawab (ID, opsional — satu per baris)'}
                            value={respIdText}
                            onChange={(e) => setRespIdText(e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            placeholder="Responsibilities (EN, optional — one per line)"
                            value={respEnText}
                            onChange={(e) => setRespEnText(e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                    </div>

                    <input
                        type="text"
                        placeholder="Technologies (comma-separated, optional)"
                        value={techText}
                        onChange={(e) => setTechText(e.target.value)}
                        className="min-h-10 w-full rounded-lg border px-3 font-mono text-xs"
                        style={inputStyle}
                    />

                    <div className="flex gap-3">
                        <button
                            type="submit"
                            className="min-h-10 rounded-lg px-5 text-xs font-semibold"
                            style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-solid-ink)' }}
                        >
                            {editingId ? (isEn ? 'Update' : 'Perbarui') : isEn ? 'Save' : 'Simpan'}
                        </button>
                        {editingId && (
                            <button
                                type="button"
                                onClick={resetAll}
                                className="min-h-10 rounded-lg px-4 text-xs"
                                style={{ backgroundColor: 'var(--bg-panel)' }}
                            >
                                {isEn ? 'Cancel' : 'Batal'}
                            </button>
                        )}
                    </div>
                </form>

                <div className="space-y-3">
                    {experiences.map((exp) => (
                        <article
                            key={exp.id}
                            className="flex flex-col justify-between gap-4 rounded-xl border p-4 sm:flex-row sm:items-center"
                            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                        >
                            <div>
                                <h3 className="text-sm font-bold">{isEn ? exp.position_en : exp.position_id}</h3>
                                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                                    {exp.organization} • {exp.start_date} - {exp.is_current ? 'Present' : exp.end_date}
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => startEdit(exp)}
                                    className="inline-flex min-h-9 items-center gap-1 rounded-lg px-3 text-xs font-semibold"
                                    style={{ backgroundColor: 'var(--bg-panel)' }}
                                >
                                    <Pencil className="h-3.5 w-3.5" />
                                    <span>Edit</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (window.confirm(isEn ? 'Delete this entry?' : 'Hapus pengalaman ini?')) {
                                            router.delete(`/admin/experience/${exp.id}`);
                                        }
                                    }}
                                    className="inline-flex min-h-9 items-center gap-1 rounded-lg px-3 text-xs font-semibold"
                                    style={{ color: 'var(--status-error)' }}
                                >
                                    <Trash2 className="h-3.5 w-3.5" />
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </>
    );
}

AdminExperience.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

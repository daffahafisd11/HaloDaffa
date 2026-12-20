import { Head, router, useForm } from '@inertiajs/react';
import { Pencil, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { AdminLayout } from '@/components/AdminLayout';
import { FormErrorsAlert } from '@/components/FormErrorsAlert';
import { useLocale } from '@/hooks/useLocale';
import { CertificateRecord } from '@/types/portfolio';

export default function AdminCertificates({ certificates }: { certificates: CertificateRecord[] }) {
    const { locale } = useLocale();
    const isEn = locale === 'en';
    const [editingId, setEditingId] = useState<number | null>(null);
    const [fileInputKey, setFileInputKey] = useState(0);

    const form = useForm({
        title_id: '',
        title_en: '',
        issuer: '',
        issued_at: '',
        credential_id: '',
        credential_url: '',
        category: 'Backend',
        description_id: '',
        description_en: '',
        sort_order: certificates.length + 1,
        is_published: true,
        image_file: null as File | null,
    });

    const startEdit = (c: CertificateRecord) => {
        setEditingId(c.id);
        setFileInputKey((k) => k + 1);
        form.setData({
            title_id: c.title_id,
            title_en: c.title_en,
            issuer: c.issuer,
            issued_at: c.issued_at ?? '',
            credential_id: c.credential_id ?? '',
            credential_url: c.credential_url ?? '',
            category: c.category,
            description_id: c.description_id ?? '',
            description_en: c.description_en ?? '',
            sort_order: c.sort_order,
            is_published: c.is_published,
            image_file: null,
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const url = editingId ? `/admin/certificates/${editingId}` : '/admin/certificates';
        form.post(url, {
            forceFormData: true,
            onSuccess: () => {
                setEditingId(null);
                setFileInputKey((k) => k + 1);
                form.reset();
            },
        });
    };

    const inputStyle = {
        backgroundColor: 'var(--bg-canvas)',
        borderColor: 'var(--border-strong)',
        color: 'var(--text-primary)',
    };

    return (
        <>
            <Head title={`${isEn ? 'Certificates' : 'Sertifikat'} — HaloDaffa Admin`} />
            <div className="space-y-8">
                <h1 className="text-2xl font-bold">{isEn ? 'Certificates Management' : 'Kelola Sertifikat'}</h1>

                <form
                    onSubmit={handleSubmit}
                    className="space-y-4 rounded-xl border p-5"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                    <h2 className="text-base font-bold">
                        {editingId ? (isEn ? 'Edit Certificate' : 'Edit Sertifikat') : isEn ? 'Add Certificate' : 'Tambah Sertifikat'}
                    </h2>

                    <FormErrorsAlert errors={form.errors} />

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                            type="text"
                            required
                            placeholder="Judul Sertifikat (ID)"
                            value={form.data.title_id}
                            onChange={(e) => form.setData('title_id', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-sm"
                            style={inputStyle}
                        />
                        <input
                            type="text"
                            required
                            placeholder="Certificate Title (EN)"
                            value={form.data.title_en}
                            onChange={(e) => form.setData('title_en', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-sm"
                            style={inputStyle}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
                        <input
                            type="text"
                            required
                            placeholder="Issuer"
                            value={form.data.issuer}
                            onChange={(e) => form.setData('issuer', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-sm"
                            style={inputStyle}
                        />
                        <input
                            type="date"
                            value={form.data.issued_at}
                            onChange={(e) => form.setData('issued_at', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-sm"
                            style={inputStyle}
                        />
                        <input
                            type="text"
                            placeholder="Credential ID"
                            value={form.data.credential_id}
                            onChange={(e) => form.setData('credential_id', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 font-mono text-xs"
                            style={inputStyle}
                        />
                        <input
                            type="text"
                            required
                            placeholder="Category"
                            value={form.data.category}
                            onChange={(e) => form.setData('category', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-sm"
                            style={inputStyle}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <textarea
                            rows={2}
                            placeholder="Deskripsi (ID)"
                            value={form.data.description_id}
                            onChange={(e) => form.setData('description_id', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                        <textarea
                            rows={2}
                            placeholder="Description (EN)"
                            value={form.data.description_en}
                            onChange={(e) => form.setData('description_en', e.target.value)}
                            className="rounded-lg border p-2.5 text-sm"
                            style={inputStyle}
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <input
                            type="url"
                            placeholder="Credential URL (optional)"
                            value={form.data.credential_url}
                            onChange={(e) => form.setData('credential_url', e.target.value)}
                            className="min-h-10 rounded-lg border px-3 text-xs"
                            style={inputStyle}
                        />
                        <input
                            key={`cert-file-${fileInputKey}`}
                            type="file"
                            accept="image/png,image/jpeg,image/webp"
                            onChange={(e) => form.setData('image_file', e.target.files?.[0] ?? null)}
                            className="text-xs"
                        />
                    </div>

                    <label className="flex items-center gap-2 text-xs">
                        <input
                            type="checkbox"
                            checked={form.data.is_published}
                            onChange={(e) => form.setData('is_published', e.target.checked)}
                        />
                        <span>Published</span>
                    </label>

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
                                onClick={() => {
                                    setEditingId(null);
                                    form.reset();
                                }}
                                className="min-h-10 rounded-lg px-4 text-xs"
                                style={{ backgroundColor: 'var(--bg-panel)' }}
                            >
                                {isEn ? 'Cancel' : 'Batal'}
                            </button>
                        )}
                    </div>
                </form>

                <div className="space-y-3">
                    {certificates.map((c) => (
                        <article
                            key={c.id}
                            className="flex flex-col justify-between gap-4 rounded-xl border p-4 sm:flex-row sm:items-center"
                            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                        >
                            <div className="flex items-center gap-4">
                                {c.image_path && (
                                    <img src={c.image_path} alt={c.title_id} className="h-14 w-20 rounded-lg object-cover" />
                                )}
                                <div>
                                    <h3 className="text-sm font-bold">{isEn ? c.title_en : c.title_id}</h3>
                                    <p className="font-mono text-xs" style={{ color: 'var(--text-secondary)' }}>
                                        {c.issuer} • {c.category} • {c.credential_id ?? '-'}
                                    </p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    onClick={() => startEdit(c)}
                                    className="inline-flex min-h-9 items-center gap-1 rounded-lg px-3 text-xs font-semibold"
                                    style={{ backgroundColor: 'var(--bg-panel)' }}
                                >
                                    <Pencil className="h-3.5 w-3.5" />
                                    <span>Edit</span>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (window.confirm(isEn ? 'Delete this certificate?' : 'Hapus sertifikat ini?')) {
                                            router.delete(`/admin/certificates/${c.id}`);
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

AdminCertificates.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

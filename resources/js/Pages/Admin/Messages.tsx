import { Head, router } from '@inertiajs/react';
import { Archive, MailOpen, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { AdminLayout } from '@/components/AdminLayout';
import { useLocale } from '@/hooks/useLocale';

interface MessageRow {
    id: number;
    name: string;
    email: string;
    subject: string;
    message: string;
    status: 'unread' | 'read' | 'archived';
    created_at: string;
}

export default function AdminMessages({
    messages,
    filterStatus,
}: {
    messages: { data: MessageRow[] };
    filterStatus: string;
}) {
    const { locale } = useLocale();
    const isEn = locale === 'en';
    const [selected, setSelected] = useState<MessageRow | null>(null);

    const setStatus = (id: number, status: 'unread' | 'read' | 'archived') => {
        router.patch(`/admin/messages/${id}/status`, { status }, { preserveScroll: true });
    };

    const deleteMsg = (id: number) => {
        if (window.confirm(isEn ? 'Delete this message?' : 'Hapus pesan ini?')) {
            router.delete(`/admin/messages/${id}`, {
                onSuccess: () => {
                    if (selected?.id === id) setSelected(null);
                },
            });
        }
    };

    return (
        <>
            <Head title={`${isEn ? 'Messages' : 'Pesan'} — HaloDaffa Admin`} />
            <div className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3">
                    <h1 className="text-2xl font-bold">{isEn ? 'Contact Messages' : 'Kotak Pesan Masuk'}</h1>
                    <div className="flex gap-1.5 font-mono text-xs">
                        {['', 'unread', 'read', 'archived'].map((st) => (
                            <button
                                key={st || 'all'}
                                type="button"
                                onClick={() => router.get('/admin/messages', st ? { status: st } : {})}
                                className="min-h-9 rounded-lg px-3 font-semibold"
                                style={{
                                    backgroundColor: filterStatus === st ? 'var(--accent-solid)' : 'var(--bg-surface)',
                                    color: filterStatus === st ? 'var(--accent-solid-ink)' : 'var(--text-primary)',
                                }}
                            >
                                {st || (isEn ? 'all' : 'semua')}
                            </button>
                        ))}
                    </div>
                </div>

                {messages.data.length === 0 ? (
                    <div className="rounded-xl border p-8 text-center" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                            {isEn ? 'No messages found for this filter.' : 'Tidak ada pesan pada filter ini.'}
                        </p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                        <div className="space-y-2 lg:col-span-6">
                            {messages.data.map((m) => (
                                <button
                                    key={m.id}
                                    type="button"
                                    onClick={() => {
                                        setSelected(m);
                                        if (m.status === 'unread') setStatus(m.id, 'read');
                                    }}
                                    className="block w-full rounded-xl border p-4 text-left transition-colors"
                                    style={{
                                        backgroundColor: selected?.id === m.id ? 'var(--bg-panel)' : 'var(--bg-surface)',
                                        borderColor: m.status === 'unread' ? 'var(--accent)' : 'var(--border-subtle)',
                                    }}
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-sm font-bold">{m.subject}</span>
                                        <span className="font-mono text-[11px]" style={{ color: 'var(--accent)' }}>
                                            {m.status}
                                        </span>
                                    </div>
                                    <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                                        {m.name} ({m.email})
                                    </p>
                                </button>
                            ))}
                        </div>

                        <div className="lg:col-span-6">
                            {selected ? (
                                <div
                                    className="space-y-4 rounded-xl border p-5"
                                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                                >
                                    <div>
                                        <h2 className="text-lg font-bold">{selected.subject}</h2>
                                        <p className="mt-1 text-xs" style={{ color: 'var(--text-secondary)' }}>
                                            {selected.name} &lt;{selected.email}&gt;
                                        </p>
                                    </div>
                                    <p className="whitespace-pre-wrap rounded-lg p-4 text-sm leading-relaxed" style={{ backgroundColor: 'var(--bg-inset)' }}>
                                        {selected.message}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setStatus(selected.id, selected.status === 'read' ? 'unread' : 'read')}
                                            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold"
                                            style={{ backgroundColor: 'var(--bg-panel)' }}
                                        >
                                            <MailOpen className="h-3.5 w-3.5" />
                                            <span>{selected.status === 'read' ? 'Mark Unread' : 'Mark Read'}</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setStatus(selected.id, 'archived')}
                                            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold"
                                            style={{ backgroundColor: 'var(--bg-panel)' }}
                                        >
                                            <Archive className="h-3.5 w-3.5" />
                                            <span>Archive</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => deleteMsg(selected.id)}
                                            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold"
                                            style={{ color: 'var(--status-error)' }}
                                        >
                                            <Trash2 className="h-3.5 w-3.5" />
                                            <span>{isEn ? 'Delete' : 'Hapus'}</span>
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="rounded-xl border p-8 text-center" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
                                    <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                                        {isEn ? 'Select a message to inspect details.' : 'Pilih pesan untuk melihat isi lengkap.'}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </>
    );
}

AdminMessages.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

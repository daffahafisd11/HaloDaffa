import { Head, Link } from '@inertiajs/react';
import React from 'react';
import { AdminLayout } from '@/components/AdminLayout';
import { useLocale } from '@/hooks/useLocale';

interface DashboardProps {
    stats: {
        projects: number;
        certificates: number;
        skills: number;
        experiences: number;
        unread_messages: number;
    };
    recentMessages: Array<{
        id: number;
        name: string;
        email: string;
        subject: string;
        status: string;
        created_at: string;
    }>;
}

export default function AdminDashboard({ stats, recentMessages }: DashboardProps) {
    const { locale } = useLocale();
    const isEn = locale === 'en';

    const statCards = [
        { label: isEn ? 'Projects' : 'Total Proyek', value: stats.projects, href: '/admin/projects' },
        { label: isEn ? 'Certificates' : 'Total Sertifikat', value: stats.certificates, href: '/admin/certificates' },
        { label: isEn ? 'Skills' : 'Total Keahlian', value: stats.skills, href: '/admin/skills' },
        { label: isEn ? 'Experiences' : 'Total Pengalaman', value: stats.experiences, href: '/admin/experience' },
        { label: isEn ? 'Unread Messages' : 'Pesan Belum Dibaca', value: stats.unread_messages, href: '/admin/messages' },
    ];

    return (
        <>
            <Head title={`${isEn ? 'Dashboard' : 'Ringkasan'} — HaloDaffa Admin`} />
            <div className="space-y-8">
                <div>
                    <h1 className="text-2xl font-bold">{isEn ? 'Dashboard Overview' : 'Ringkasan Dashboard'}</h1>
                    <p className="mt-1 text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {isEn ? 'Live metrics from HaloDaffa PostgreSQL database.' : 'Data aktual langsung dari basis data PostgreSQL HaloDaffa.'}
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
                    {statCards.map((item) => (
                        <Link
                            key={item.label}
                            href={item.href}
                            className="rounded-xl border p-4 transition-colors hover:border-[var(--accent)]"
                            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                        >
                            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                                {item.label}
                            </p>
                            <p className="mt-2 font-mono text-2xl font-bold" style={{ color: 'var(--accent)' }}>
                                {item.value}
                            </p>
                        </Link>
                    ))}
                </div>

                <section
                    className="rounded-xl border p-5"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                    <div className="mb-4 flex items-center justify-between">
                        <h2 className="text-base font-bold">
                            {isEn ? 'Recent Contact Messages' : 'Pesan Masuk Terbaru'}
                        </h2>
                        <Link href="/admin/messages" className="text-xs font-semibold underline" style={{ color: 'var(--accent)' }}>
                            {isEn ? 'Manage all' : 'Kelola semua'}
                        </Link>
                    </div>

                    {recentMessages.length === 0 ? (
                        <p className="text-sm" style={{ color: 'var(--text-secondary)' }}>
                            {isEn ? 'No messages received yet.' : 'Belum ada pesan masuk.'}
                        </p>
                    ) : (
                        <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                            {recentMessages.map((msg) => (
                                <div key={msg.id} className="flex flex-col justify-between gap-2 py-3 sm:flex-row sm:items-center" style={{ borderColor: 'var(--border-subtle)' }}>
                                    <div>
                                        <p className="text-sm font-semibold">{msg.subject}</p>
                                        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                                            {msg.name} ({msg.email})
                                        </p>
                                    </div>
                                    <span
                                        className="w-fit rounded px-2 py-0.5 font-mono text-xs"
                                        style={{
                                            backgroundColor: msg.status === 'unread' ? 'var(--accent-muted)' : 'var(--bg-panel)',
                                            color: msg.status === 'unread' ? 'var(--accent)' : 'var(--text-secondary)',
                                        }}
                                    >
                                        {msg.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </section>
            </div>
        </>
    );
}

AdminDashboard.layout = (page: React.ReactNode) => <AdminLayout>{page}</AdminLayout>;

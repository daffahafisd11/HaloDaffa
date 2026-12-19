import { Link, router, usePage } from '@inertiajs/react';
import {
    Award,
    Briefcase,
    ExternalLink,
    FolderKanban,
    LayoutDashboard,
    LogOut,
    Mail,
    Menu,
    Settings,
    User,
    Wrench,
    X,
} from 'lucide-react';
import React, { useState } from 'react';
import { HaloDaffaLogo } from '@/components/HaloDaffaLogo';
import { SharedInertiaProps, useLocale } from '@/hooks/useLocale';

export function AdminLayout({ children }: { children: React.ReactNode }) {
    const page = usePage<SharedInertiaProps>();
    const pathname = page.url.split('?')[0] || '/admin';
    const { locale, switchLocale, auth, flash } = useLocale();
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const isEn = locale === 'en';

    const navItems = [
        { href: '/admin', label: isEn ? 'Overview' : 'Ringkasan', Icon: LayoutDashboard },
        { href: '/admin/profile', label: isEn ? 'Profile & About' : 'Profil & Tentang', Icon: User },
        { href: '/admin/skills', label: isEn ? 'Skills' : 'Keahlian', Icon: Wrench },
        { href: '/admin/projects', label: isEn ? 'Projects' : 'Proyek', Icon: FolderKanban },
        { href: '/admin/certificates', label: isEn ? 'Certificates' : 'Sertifikat', Icon: Award },
        { href: '/admin/experience', label: isEn ? 'Experience' : 'Pengalaman', Icon: Briefcase },
        { href: '/admin/messages', label: isEn ? 'Messages' : 'Pesan', Icon: Mail },
        { href: '/admin/settings', label: isEn ? 'Settings & Deva' : 'Pengaturan & Deva', Icon: Settings },
    ];

    const isActive = (href: string) =>
        href === '/admin' ? pathname === '/admin' : pathname.startsWith(href);

    return (
        <div className="flex min-h-dvh" style={{ backgroundColor: 'var(--bg-canvas)', color: 'var(--text-primary)' }}>
            {/* Desktop Sidebar */}
            <aside
                className="hidden w-64 shrink-0 flex-col border-r lg:flex"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
                <div className="flex h-16 items-center justify-between border-b px-5" style={{ borderColor: 'var(--border-subtle)' }}>
                    <Link href="/admin" className="inline-flex items-center gap-2.5 font-mono text-sm font-bold" style={{ color: 'var(--accent)' }}>
                        <HaloDaffaLogo size="sm" />
                        <span>HaloDaffa Admin</span>
                    </Link>
                </div>

                <nav aria-label="Admin navigation" className="flex-1 space-y-1 p-3">
                    {navItems.map(({ href, label, Icon }) => {
                        const active = isActive(href);
                        return (
                            <Link
                                key={href}
                                href={href}
                                className="flex min-h-10 items-center gap-2.5 rounded-lg px-3 text-sm font-medium transition-colors"
                                style={{
                                    backgroundColor: active ? 'var(--accent-muted)' : 'transparent',
                                    color: active ? 'var(--accent)' : 'var(--text-secondary)',
                                }}
                            >
                                <Icon className="h-4 w-4 shrink-0" />
                                <span>{label}</span>
                            </Link>
                        );
                    })}
                </nav>

                <div className="space-y-2 border-t p-3" style={{ borderColor: 'var(--border-subtle)' }}>
                    <Link
                        href="/"
                        className="flex min-h-10 items-center gap-2 rounded-lg px-3 text-xs font-medium"
                        style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-primary)' }}
                    >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>{isEn ? 'View Public Portfolio' : 'Lihat Portofolio Publik'}</span>
                    </Link>
                    <button
                        type="button"
                        onClick={() => router.post('/admin/logout')}
                        className="flex min-h-10 w-full items-center gap-2 rounded-lg px-3 text-xs font-medium"
                        style={{ color: 'var(--status-error)' }}
                    >
                        <LogOut className="h-3.5 w-3.5" />
                        <span>{isEn ? 'Sign Out' : 'Keluar'}</span>
                    </button>
                </div>
            </aside>

            <div className="flex min-w-0 flex-1 flex-col">
                <header
                    className="flex h-16 items-center justify-between gap-3 border-b px-4 sm:px-6"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                >
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={() => setSidebarOpen((s) => !s)}
                            aria-label="Menu"
                            className="inline-flex h-10 w-10 items-center justify-center rounded-lg lg:hidden"
                            style={{ backgroundColor: 'var(--bg-panel)' }}
                        >
                            {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                        </button>
                        <span className="text-sm font-semibold">
                            {auth?.user?.name ?? 'Administrator'}
                        </span>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="inline-flex rounded-lg p-0.5 font-mono text-xs" style={{ backgroundColor: 'var(--bg-panel)' }}>
                            <button
                                type="button"
                                onClick={() => switchLocale('id')}
                                className="rounded-md px-2.5 py-1 font-semibold"
                                style={{
                                    backgroundColor: locale === 'id' ? 'var(--accent-solid)' : 'transparent',
                                    color: locale === 'id' ? 'var(--accent-solid-ink)' : 'var(--text-secondary)',
                                }}
                            >
                                ID
                            </button>
                            <button
                                type="button"
                                onClick={() => switchLocale('en')}
                                className="rounded-md px-2.5 py-1 font-semibold"
                                style={{
                                    backgroundColor: locale === 'en' ? 'var(--accent-solid)' : 'transparent',
                                    color: locale === 'en' ? 'var(--accent-solid-ink)' : 'var(--text-secondary)',
                                }}
                            >
                                EN
                            </button>
                        </div>

                        <button
                            type="button"
                            onClick={() => router.post('/admin/logout')}
                            className="inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-xs font-semibold lg:hidden"
                            style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--status-error)' }}
                        >
                            <LogOut className="h-3.5 w-3.5" />
                        </button>
                    </div>
                </header>

                {sidebarOpen && (
                    <nav
                        className="grid grid-cols-2 gap-2 border-b p-3 lg:hidden"
                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                    >
                        {navItems.map(({ href, label, Icon }) => (
                            <Link
                                key={href}
                                href={href}
                                onClick={() => setSidebarOpen(false)}
                                className="flex min-h-10 items-center gap-2 rounded-lg px-3 text-xs font-medium"
                                style={{
                                    backgroundColor: isActive(href) ? 'var(--accent-muted)' : 'var(--bg-panel)',
                                    color: isActive(href) ? 'var(--accent)' : 'var(--text-primary)',
                                }}
                            >
                                <Icon className="h-3.5 w-3.5" />
                                <span>{label}</span>
                            </Link>
                        ))}
                    </nav>
                )}

                <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 p-4 sm:p-6">
                    {flash?.success && (
                        <div
                            role="status"
                            className="rounded-lg border px-4 py-3 text-sm"
                            style={{
                                backgroundColor: 'var(--accent-muted)',
                                borderColor: 'var(--accent)',
                                color: 'var(--text-primary)',
                            }}
                        >
                            {flash.success}
                        </div>
                    )}
                    {flash?.error && (
                        <div
                            role="alert"
                            className="rounded-lg border px-4 py-3 text-sm"
                            style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--status-error)',
                                color: 'var(--status-error)',
                            }}
                        >
                            {flash.error}
                        </div>
                    )}

                    {children}
                </main>
            </div>
        </div>
    );
}

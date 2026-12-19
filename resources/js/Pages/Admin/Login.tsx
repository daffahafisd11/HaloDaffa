import { Head, Link, useForm } from '@inertiajs/react';
import React from 'react';
import { HaloDaffaLogo } from '@/components/HaloDaffaLogo';
import { useLocale } from '@/hooks/useLocale';

export default function AdminLogin() {
    const { locale, switchLocale } = useLocale();
    const isEn = locale === 'en';

    const form = useForm({
        email: '',
        password: '',
        remember: false,
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        form.post('/admin/login');
    };

    return (
        <>
            <Head title={`${isEn ? 'Admin Sign In' : 'Masuk Admin'} — HaloDaffa`} />
            <div className="flex min-h-dvh items-center justify-center px-4" style={{ backgroundColor: 'var(--bg-canvas)' }}>
                <div
                    className="w-full max-w-md rounded-2xl border p-6 sm:p-8"
                    style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-subtle)',
                        boxShadow: 'var(--shadow-panel)',
                    }}
                >
                    <div className="mb-6 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                            <HaloDaffaLogo size="md" />
                            <div>
                                <h1 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>
                                    HaloDaffa Admin
                                </h1>
                                <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                                    {isEn ? 'Administrator Authentication' : 'Autentikasi Administrator'}
                                </p>
                            </div>
                        </div>

                        <div className="inline-flex rounded-lg p-0.5 font-mono text-xs" style={{ backgroundColor: 'var(--bg-panel)' }}>
                            <button
                                type="button"
                                onClick={() => switchLocale('id')}
                                className="rounded px-2 py-1 font-semibold"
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
                                className="rounded px-2 py-1 font-semibold"
                                style={{
                                    backgroundColor: locale === 'en' ? 'var(--accent-solid)' : 'transparent',
                                    color: locale === 'en' ? 'var(--accent-solid-ink)' : 'var(--text-secondary)',
                                }}
                            >
                                EN
                            </button>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="admin-email" className="mb-1.5 block text-xs font-semibold">
                                Email
                            </label>
                            <input
                                id="admin-email"
                                type="email"
                                required
                                value={form.data.email}
                                onChange={(e) => form.setData('email', e.target.value)}
                                className="min-h-11 w-full rounded-lg border px-3 text-sm"
                                style={{
                                    backgroundColor: 'var(--bg-canvas)',
                                    borderColor: form.errors.email ? 'var(--status-error)' : 'var(--border-strong)',
                                    color: 'var(--text-primary)',
                                }}
                            />
                            {form.errors.email && (
                                <p className="mt-1 text-xs" style={{ color: 'var(--status-error)' }}>
                                    {form.errors.email}
                                </p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="admin-password" className="mb-1.5 block text-xs font-semibold">
                                {isEn ? 'Password' : 'Kata Sandi'}
                            </label>
                            <input
                                id="admin-password"
                                type="password"
                                required
                                value={form.data.password}
                                onChange={(e) => form.setData('password', e.target.value)}
                                className="min-h-11 w-full rounded-lg border px-3 text-sm"
                                style={{
                                    backgroundColor: 'var(--bg-canvas)',
                                    borderColor: form.errors.password ? 'var(--status-error)' : 'var(--border-strong)',
                                    color: 'var(--text-primary)',
                                }}
                            />
                            {form.errors.password && (
                                <p className="mt-1 text-xs" style={{ color: 'var(--status-error)' }}>
                                    {form.errors.password}
                                </p>
                            )}
                        </div>

                        <label className="flex items-center gap-2 text-xs" style={{ color: 'var(--text-secondary)' }}>
                            <input
                                type="checkbox"
                                checked={form.data.remember}
                                onChange={(e) => form.setData('remember', e.target.checked)}
                                className="h-4 w-4 rounded accent-[#68765B]"
                            />
                            <span>{isEn ? 'Keep me signed in' : 'Ingat sesi saya'}</span>
                        </label>

                        <button
                            type="submit"
                            disabled={form.processing}
                            className="min-h-11 w-full rounded-lg text-sm font-semibold disabled:opacity-60"
                            style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-solid-ink)' }}
                        >
                            {form.processing ? (isEn ? 'Signing in...' : 'Memproses...') : isEn ? 'Sign In' : 'Masuk'}
                        </button>
                    </form>

                    <div className="mt-5 text-center">
                        <Link href="/" className="text-xs underline underline-offset-4" style={{ color: 'var(--text-secondary)' }}>
                            {isEn ? 'Back to Public Portfolio' : 'Kembali ke Portofolio Publik'}
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}

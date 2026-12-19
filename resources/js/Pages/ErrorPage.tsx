import { Head, Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';
import React from 'react';
import { PublicLayout } from '@/components/PublicLayout';
import { useLocale } from '@/hooks/useLocale';

export default function ErrorPage({ status = 404 }: { status?: number }) {
    const { dict } = useLocale();
    const copy = dict.errors[status] ?? dict.errors[404];

    return (
        <>
            <Head title={`${copy.title} | HaloDaffa`} />
            <div className="mx-auto flex min-h-[55dvh] max-w-xl flex-col items-start justify-center space-y-5 py-12">
                <span
                    className="rounded-md px-2.5 py-1 font-mono text-xs font-semibold"
                    style={{ backgroundColor: 'var(--accent-muted)', color: 'var(--accent)' }}
                >
                    HTTP {status}
                </span>
                <h1 className="text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
                    {copy.title}
                </h1>
                <p className="text-sm leading-relaxed sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                    {copy.desc}
                </p>
                <Link
                    href="/"
                    className="inline-flex min-h-11 items-center gap-2 rounded-lg px-5 text-sm font-semibold"
                    style={{
                        backgroundColor: 'var(--accent-solid)',
                        color: 'var(--accent-solid-ink)',
                    }}
                >
                    <ArrowLeft className="h-4 w-4" />
                    <span>{copy.backHome}</span>
                </Link>
            </div>
        </>
    );
}

ErrorPage.layout = (page: React.ReactNode) => <PublicLayout>{page}</PublicLayout>;

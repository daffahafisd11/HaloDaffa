import React from 'react';
import { PublicLayout } from '@/components/PublicLayout';
import { SafeTerminalConsole } from '@/components/SafeTerminalConsole';
import { SeoHead } from '@/components/SeoHead';
import { TerminalSnapshotData, useLocale } from '@/hooks/useLocale';
import { SeoMeta } from '@/types/portfolio';

export default function Terminal({
    seo,
    terminalData,
}: {
    seo: SeoMeta;
    terminalData: TerminalSnapshotData;
}) {
    const { dict } = useLocale();

    return (
        <>
            <SeoHead seo={seo} />
            <div className="space-y-4">
                <header>
                    <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                        {dict.terminal.eyebrow}
                    </p>
                    <h1 className="mt-1 text-2xl font-bold sm:text-3xl" style={{ color: 'var(--text-primary)' }}>
                        {dict.terminal.title}
                    </h1>
                    <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {dict.terminal.subtitle}
                    </p>
                </header>

                <SafeTerminalConsole terminalData={terminalData} />
            </div>
        </>
    );
}

Terminal.layout = (page: React.ReactNode) => <PublicLayout>{page}</PublicLayout>;

import { Check, Copy } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { useAudio } from '@/features/audio/AudioContext';

interface JsonProfileViewerProps {
    title: string;
    subtitle: string;
    copyLabel: string;
    copiedLabel: string;
    data: unknown;
}

function renderJsonValue(segment: string, prefix: string): React.ReactNode[] {
    const trimmed = segment.trim();
    const leadingSpaces = segment.slice(0, segment.length - segment.trimStart().length);

    if (trimmed.startsWith('"')) {
        const hasComma = trimmed.endsWith(',');
        const raw = hasComma ? trimmed.slice(0, -1) : trimmed;
        return [
            <span key={`${prefix}-sp`}>{leadingSpaces}</span>,
            <span key={`${prefix}-str`} style={{ color: 'var(--syn-string)' }}>
                {raw}
            </span>,
            hasComma ? (
                <span key={`${prefix}-cm`} style={{ color: 'var(--code-muted)' }}>
                    ,
                </span>
            ) : null,
        ];
    }

    if (/^\d+(\.\d+)?,?$/.test(trimmed)) {
        const hasComma = trimmed.endsWith(',');
        const num = hasComma ? trimmed.slice(0, -1) : trimmed;
        return [
            <span key={`${prefix}-sp`}>{leadingSpaces}</span>,
            <span key={`${prefix}-num`} style={{ color: 'var(--syn-number)' }}>
                {num}
            </span>,
            hasComma ? (
                <span key={`${prefix}-cm`} style={{ color: 'var(--code-muted)' }}>
                    ,
                </span>
            ) : null,
        ];
    }

    if (/^(true|false|null),?$/.test(trimmed)) {
        const hasComma = trimmed.endsWith(',');
        const word = hasComma ? trimmed.slice(0, -1) : trimmed;
        return [
            <span key={`${prefix}-sp`}>{leadingSpaces}</span>,
            <span key={`${prefix}-kw`} style={{ color: 'var(--syn-keyword)' }}>
                {word}
            </span>,
            hasComma ? (
                <span key={`${prefix}-cm`} style={{ color: 'var(--code-muted)' }}>
                    ,
                </span>
            ) : null,
        ];
    }

    return [
        <span key={`${prefix}-br`} style={{ color: 'var(--code-secondary)' }}>
            {segment}
        </span>,
    ];
}

function renderHighlightedLine(line: string): React.ReactNode[] {
    const keyMatch = line.match(/^(\s*)"([^"]+)"(\s*:\s*)(.*)$/);
    if (keyMatch) {
        const [, indent, key, colon, rest] = keyMatch;
        return [
            <span key="ind">{indent}</span>,
            <span key="key" style={{ color: 'var(--syn-property)' }}>
                "{key}"
            </span>,
            <span key="col" style={{ color: 'var(--code-muted)' }}>
                {colon}
            </span>,
            ...renderJsonValue(rest, 'val'),
        ];
    }

    return renderJsonValue(line, 'line');
}

export function JsonProfileViewer({
    title,
    subtitle,
    copyLabel,
    copiedLabel,
    data,
}: JsonProfileViewerProps) {
    const [copied, setCopied] = useState(false);
    const { playSound } = useAudio();

    const lines = useMemo(() => JSON.stringify(data, null, 2).split('\n'), [data]);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(lines.join('\n'));
            setCopied(true);
            playSound('notify');
            window.setTimeout(() => setCopied(false), 1800);
        } catch {
            // Clipboard unavailable.
        }
    };

    return (
        <section
            aria-label={title}
            className="overflow-hidden rounded-xl border"
            style={{
                backgroundColor: 'var(--code-bg)',
                borderColor: 'var(--code-border)',
                boxShadow: '0 16px 36px -14px rgba(20, 24, 31, 0.35)',
            }}
        >
            <div
                className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3"
                style={{
                    backgroundColor: 'var(--code-header)',
                    borderColor: 'var(--code-border)',
                }}
            >
                <div>
                    <h2 className="font-mono text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--code-accent)' }}>
                        {title}
                    </h2>
                    <p className="mt-0.5 text-xs" style={{ color: 'var(--code-secondary)' }}>
                        {subtitle}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border px-3 font-mono text-xs font-medium transition-colors"
                    style={{
                        backgroundColor: copied ? 'var(--code-accent)' : 'var(--code-bg)',
                        borderColor: copied ? 'var(--code-accent)' : 'var(--code-border)',
                        color: copied ? '#11161D' : 'var(--code-text)',
                    }}
                >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? copiedLabel : copyLabel}</span>
                </button>
            </div>

            <div className="max-h-[30rem] overflow-auto px-3 py-4 font-mono text-xs leading-6 sm:px-5 sm:text-[13px]">
                {lines.map((line, idx) => (
                    <div key={idx} className="flex rounded px-2 hover:bg-white/[0.04]">
                        <span
                            className="mr-4 w-7 shrink-0 select-none text-right"
                            style={{ color: 'var(--code-muted)' }}
                            aria-hidden="true"
                        >
                            {idx + 1}
                        </span>
                        <span className="whitespace-pre">{renderHighlightedLine(line)}</span>
                    </div>
                ))}
            </div>
        </section>
    );
}

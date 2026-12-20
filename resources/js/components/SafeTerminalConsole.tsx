import { Link, router } from '@inertiajs/react';
import { Trash2 } from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';
import { useAudio } from '@/features/audio/AudioContext';
import { DevaCharacter } from '@/features/deva/components/DevaCharacter';
import { useDeva } from '@/features/deva/hooks/useDeva';
import { TerminalSnapshotData, useLocale } from '@/hooks/useLocale';

interface TerminalEntry {
    id: number;
    command?: string;
    lines: string[];
    isDeva?: boolean;
    isError?: boolean;
}

export const KNOWN_TERMINAL_COMMANDS = [
    'help',
    'about',
    'whoami',
    'skills',
    'projects',
    'certificates',
    'experience',
    'contact',
    'games',
    'neofetch',
    'date',
    'clear',
    'exit',
    'deva',
    'deva hello',
    'deva help',
    'deva projects',
    'deva guide',
    'deva hide',
    'deva show',
    'deva tour',
];

const QUICK_CHIPS = ['help', 'projects', 'deva hello', 'deva guide', 'neofetch', 'clear'];

export function SafeTerminalConsole({
    terminalData,
    compact = false,
    onExitTerminal,
}: {
    terminalData: TerminalSnapshotData;
    compact?: boolean;
    onExitTerminal?: () => void;
}) {
    const { locale, dict, pick } = useLocale();
    const { playSound } = useAudio();
    const { state: devaState, runTerminalDevaCommand } = useDeva();

    const [input, setInput] = useState('');
    const [history, setHistory] = useState<string[]>([]);
    const [historyIdx, setHistoryIdx] = useState<number>(-1);
    const [entries, setEntries] = useState<TerminalEntry[]>(() => [
        {
            id: 1,
            lines: [dict.terminal.welcomeLine1, dict.terminal.welcomeLine2],
        },
    ]);

    const inputRef = useRef<HTMLInputElement>(null);
    const scrollRef = useRef<HTMLDivElement>(null);
    const nextId = useRef(2);

    useEffect(() => {
        scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [entries]);

    const pushEntry = (entry: Omit<TerminalEntry, 'id'>) => {
        setEntries((prev) => [...prev, { id: nextId.current++, ...entry }]);
    };

    const executeCommand = (raw: string) => {
        const trimmed = raw.trim();
        if (!trimmed) return;

        setHistory((prev) => [trimmed, ...prev]);
        setHistoryIdx(-1);

        const parts = trimmed.split(/\s+/);
        const cmd = parts[0].toLowerCase();
        const args = parts.slice(1);

        if (cmd === 'clear') {
            playSound('terminalExec');
            setEntries([]);
            return;
        }

        if (cmd === 'exit') {
            playSound('navigate');
            if (onExitTerminal) {
                onExitTerminal();
            } else {
                router.visit('/');
            }
            return;
        }

        if (cmd === 'deva') {
            const result = runTerminalDevaCommand(args);
            pushEntry({
                command: trimmed,
                lines: result.outputLines,
                isDeva: true,
            });
            return;
        }

        if (cmd === 'help') {
            playSound('terminalExec');
            pushEntry({
                command: trimmed,
                lines:
                    locale === 'en'
                        ? [
                              dict.terminal.helpHeader,
                              '  help           Show this command reference',
                              '  about          Show Daffa summary profile',
                              '  whoami         Show current visitor and owner session',
                              '  skills         List technical expertise from PostgreSQL',
                              '  projects       List projects (RANUSA, Kampung Trimulyo, Tuklife Semarang)',
                              '  certificates   List certificates and credentials',
                              '  experience     Show experience timeline',
                              '  contact        Show contact channels',
                              '  games          Open Mini Games arena',
                              '  neofetch       Display HaloDaffa system overview',
                              '  date           Print current date & time',
                              '  deva <cmd>     Interact with Deva (deva hello, deva help, deva projects, deva guide, deva hide)',
                              '  clear          Clear terminal output',
                              '  exit           Close terminal / return to visual view',
                          ]
                        : [
                              dict.terminal.helpHeader,
                              '  help           Tampilkan daftar perintah',
                              '  about          Tampilkan ringkasan profil Daffa',
                              '  whoami         Info sesi pengunjung & pemilik portofolio',
                              '  skills         Daftar keahlian teknis dari PostgreSQL',
                              '  projects       Daftar proyek (RANUSA, Kampung Trimulyo, Tuklife Semarang)',
                              '  certificates   Daftar sertifikat dan kredensial',
                              '  experience     Tampilkan lini masa pengalaman',
                              '  contact        Tampilkan tautan kontak',
                              '  games          Buka arena Mini Games',
                              '  neofetch       Ringkasan sistem HaloDaffa',
                              '  date           Tampilkan tanggal & waktu saat ini',
                              '  deva <cmd>     Interaksi dengan Deva (deva hello, deva help, deva projects, deva guide, deva hide)',
                              '  clear          Bersihkan layar terminal',
                              '  exit           Tutup terminal / kembali ke tampilan visual',
                          ],
            });
            return;
        }

        if (cmd === 'whoami') {
            playSound('terminalExec');
            const p = terminalData.profile;
            pushEntry({
                command: trimmed,
                lines: [
                    'session: visitor@halodaffa',
                    `owner: ${p?.owner_name ?? 'Daffa Hafisd Prabowo'}`,
                    `role: ${pick(p?.role_id, p?.role_en)}`,
                    `location: ${p?.location ?? 'Indonesia'}`,
                ],
            });
            return;
        }

        if (cmd === 'about') {
            playSound('terminalExec');
            const p = terminalData.profile;
            pushEntry({
                command: trimmed,
                lines: [
                    `${p?.owner_name ?? 'Daffa Hafisd Prabowo'} | ${pick(p?.role_id, p?.role_en)}`,
                    pick(p?.summary_id, p?.summary_en),
                    pick(p?.backend_focus_id, p?.backend_focus_en),
                ],
            });
            return;
        }

        if (cmd === 'skills') {
            playSound('terminalExec');
            const lines = terminalData.skillCategories.flatMap((cat) => [
                `[${pick(cat.name_id, cat.name_en)}]`,
                ...cat.skills.map((s) => `  - ${s.name}`),
            ]);
            pushEntry({
                command: trimmed,
                lines: lines.length > 0 ? lines : ['No skills found.'],
            });
            return;
        }

        if (cmd === 'projects') {
            playSound('terminalExec');
            if (args[0]) {
                const match = terminalData.projects.find((p) => p.slug === args[0].toLowerCase());
                if (match) {
                    pushEntry({
                        command: trimmed,
                        lines: [`Opening /projects/${match.slug}...`],
                    });
                    router.visit(`/projects/${match.slug}`);
                    return;
                }
            }
            pushEntry({
                command: trimmed,
                lines: terminalData.projects.map(
                    (p) =>
                        `* ${pick(p.title_id, p.title_en)} (/projects/${p.slug}) [${p.year}] - ${(p.tech_stack ?? []).join(', ')}`
                ),
            });
            return;
        }

        if (cmd === 'certificates') {
            playSound('terminalExec');
            pushEntry({
                command: trimmed,
                lines: terminalData.certificates.map(
                    (c) =>
                        `* ${pick(c.title_id, c.title_en)} | ${c.issuer} | ID: ${c.credential_id ?? '-'}`
                ),
            });
            return;
        }

        if (cmd === 'experience') {
            playSound('terminalExec');
            pushEntry({
                command: trimmed,
                lines: terminalData.experiences.map(
                    (e) =>
                        `[${e.start_date} - ${e.is_current ? dict.experience.present : e.end_date ?? '-'}] ${pick(e.position_id, e.position_en)} @ ${e.organization}`
                ),
            });
            return;
        }

        if (cmd === 'contact') {
            playSound('terminalExec');
            pushEntry({
                command: trimmed,
                lines: [
                    ...terminalData.socialLinks.map((l) => `${l.platform}: ${l.url}`),
                    locale === 'en' ? 'Contact form: /contact' : 'Formulir kontak: /contact',
                ],
            });
            return;
        }

        if (cmd === 'games') {
            playSound('navigate');
            router.visit('/games');
            return;
        }

        if (cmd === 'neofetch') {
            playSound('terminalExec');
            const p = terminalData.profile;
            pushEntry({
                command: trimmed,
                lines: [
                    'visitor@halodaffa',
                    '-----------------',
                    `Brand     : ${p?.brand_name ?? 'HaloDaffa'}`,
                    `Owner     : ${p?.owner_name ?? 'Daffa Hafisd Prabowo'}`,
                    'Stack     : Laravel + Inertia.js + React + TypeScript + PostgreSQL',
                    `Locale    : ${locale.toUpperCase()}`,
                    'Companion : Deva',
                    `Projects  : ${terminalData.projects.length}`,
                ],
            });
            return;
        }

        if (cmd === 'date') {
            playSound('terminalExec');
            pushEntry({
                command: trimmed,
                lines: [new Date().toLocaleString(locale === 'en' ? 'en-US' : 'id-ID')],
            });
            return;
        }

        playSound('gameError');
        pushEntry({
            command: trimmed,
            lines: [`${cmd}: ${dict.terminal.unknownCmd}`],
            isError: true,
        });
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'l') {
            e.preventDefault();
            setEntries([]);
            return;
        }
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            if (history.length === 0) return;
            const nextIdx = Math.min(historyIdx + 1, history.length - 1);
            setHistoryIdx(nextIdx);
            setInput(history[nextIdx]);
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            if (historyIdx <= 0) {
                setHistoryIdx(-1);
                setInput('');
            } else {
                const nextIdx = historyIdx - 1;
                setHistoryIdx(nextIdx);
                setInput(history[nextIdx]);
            }
        } else if (e.key === 'Tab') {
            e.preventDefault();
            const q = input.trim().toLowerCase();
            if (!q) return;
            const match = KNOWN_TERMINAL_COMMANDS.find((c) => c.startsWith(q));
            if (match) setInput(match);
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        executeCommand(input);
        setInput('');
    };

    return (
        <div className="flex h-full flex-col gap-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                    {QUICK_CHIPS.map((chip) => (
                        <button
                            key={chip}
                            type="button"
                            onClick={() => {
                                executeCommand(chip);
                                inputRef.current?.focus();
                            }}
                            className="min-h-8 rounded-md px-2.5 font-mono text-[11px] transition-colors"
                            style={{
                                backgroundColor: 'var(--bg-panel)',
                                color: chip.startsWith('deva') ? 'var(--accent)' : 'var(--text-primary)',
                            }}
                        >
                            {chip}
                        </button>
                    ))}
                </div>
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => {
                            setEntries([]);
                            playSound('terminalExec');
                        }}
                        className="inline-flex min-h-8 items-center gap-1 rounded-md px-2.5 font-mono text-[11px]"
                        style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-secondary)' }}
                    >
                        <Trash2 className="h-3 w-3" />
                        <span>{dict.terminal.clear}</span>
                    </button>
                    {!compact && (
                        <Link
                            href="/"
                            onClick={() => playSound('navigate')}
                            className="inline-flex min-h-8 items-center rounded-md px-2.5 font-mono text-[11px] font-semibold"
                            style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--accent)' }}
                        >
                            {dict.terminal.exitVisual}
                        </Link>
                    )}
                </div>
            </div>

            <section
                aria-label="Interactive terminal session"
                onClick={() => inputRef.current?.focus()}
                className={`flex flex-1 flex-col justify-between overflow-hidden rounded-lg border p-3 font-mono text-xs sm:p-4 ${
                    compact ? 'min-h-0' : 'min-h-[22rem] max-h-[62dvh] sm:min-h-[26rem] sm:text-sm'
                }`}
                style={{
                    backgroundColor: 'var(--code-bg)',
                    borderColor: 'var(--code-border)',
                    color: 'var(--code-text)',
                }}
            >
                <div className="flex-1 space-y-3 overflow-y-auto pr-1">
                    {entries.map((entry) => (
                        <div key={entry.id} className="space-y-1">
                            {entry.command && (
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <span style={{ color: 'var(--code-accent)' }}>visitor@halodaffa:~$</span>
                                    <span className="break-all">{entry.command}</span>
                                </div>
                            )}
                            {entry.isDeva ? (
                                <div
                                    className="flex items-start gap-2.5 rounded-lg p-2.5"
                                    style={{ backgroundColor: 'var(--code-header)' }}
                                >
                                    <DevaCharacter state={devaState} size="xs" />
                                    <div className="min-w-0 space-y-0.5">
                                        {entry.lines.map((line, i) => (
                                            <p
                                                key={i}
                                                className="whitespace-pre-wrap break-words leading-relaxed"
                                                style={{ color: i === 0 ? 'var(--code-accent)' : 'var(--code-text)' }}
                                            >
                                                {line}
                                            </p>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-0.5">
                                    {entry.lines.map((line, i) => (
                                        <p
                                            key={i}
                                            className="whitespace-pre-wrap break-words leading-relaxed"
                                            style={{
                                                color: entry.isError ? 'var(--code-error)' : 'var(--code-secondary)',
                                            }}
                                        >
                                            {line}
                                        </p>
                                    ))}
                                </div>
                            )}
                        </div>
                    ))}
                    <div ref={scrollRef} />
                </div>

                <form
                    onSubmit={handleSubmit}
                    className="mt-3 flex items-center gap-2 border-t pt-2.5"
                    style={{ borderColor: 'var(--code-border)' }}
                >
                    <label htmlFor={compact ? 'integrated-terminal-input' : 'terminal-cmd-input'} className="shrink-0" style={{ color: 'var(--code-accent)' }}>
                        visitor@halodaffa:~$
                    </label>
                    <input
                        id={compact ? 'integrated-terminal-input' : 'terminal-cmd-input'}
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(e) => {
                            setInput(e.target.value);
                            playSound('terminalType');
                        }}
                        onKeyDown={handleKeyDown}
                        placeholder={dict.terminal.promptPlaceholder}
                        autoComplete="off"
                        autoCapitalize="none"
                        spellCheck={false}
                        className="min-h-10 min-w-0 flex-1 bg-transparent text-xs outline-none placeholder:text-[#6C788B] sm:text-sm"
                        style={{ color: 'var(--code-text)' }}
                    />
                    <button
                        type="submit"
                        className="min-h-9 shrink-0 rounded-md px-3 text-xs font-semibold"
                        style={{
                            backgroundColor: 'var(--code-accent)',
                            color: '#11161D',
                        }}
                    >
                        {dict.terminal.send}
                    </button>
                </form>
            </section>
        </div>
    );
}

import { Link, router, usePage } from '@inertiajs/react';
import { AnimatePresence, motion } from 'framer-motion';
import {
    Award,
    Briefcase,
    ChevronDown,
    ChevronRight,
    Code2,
    FileCode2,
    FileJson,
    FileText,
    Files,
    Folder,
    FolderGit2,
    FolderOpen,
    Gamepad2,
    GripHorizontal,
    LayoutTemplate,
    Mail,
    PanelLeft,
    Settings,
    Terminal as TerminalIcon,
    User,
    Volume2,
    VolumeX,
    X,
} from 'lucide-react';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AudioControls } from '@/features/audio/AudioControls';
import { useAudio } from '@/features/audio/AudioContext';
import { useDeva } from '@/features/deva/hooks/useDeva';
import { SharedInertiaProps, useLocale } from '@/hooks/useLocale';
import { HaloDaffaLogo } from './HaloDaffaLogo';
import { SafeTerminalConsole } from './SafeTerminalConsole';

export interface WorkspaceTab {
    path: string;
    fileName: string;
    folder?: string;
}

export function resolveWorkspaceFileMeta(
    pathname: string,
    workspaceProjects: { slug: string; title_id: string; title_en: string }[]
): WorkspaceTab {
    if (pathname === '/' || pathname === 'README.md') {
        return { path: '/', fileName: 'README.md' };
    }
    if (pathname.startsWith('/about') || pathname === 'about.md') {
        return { path: '/about', fileName: 'about.md' };
    }
    if (pathname.startsWith('/skills') || pathname === 'skills.json') {
        return { path: '/skills', fileName: 'skills.json' };
    }
    if (pathname.startsWith('/projects/')) {
        const slug = pathname.replace('/projects/', '').split('/')[0];
        const exists = workspaceProjects.find((p) => p.slug === slug);
        return {
            path: `/projects/${slug}`,
            fileName: `${exists ? exists.slug : slug}.md`,
            folder: 'projects',
        };
    }
    if (pathname.startsWith('/projects')) {
        return { path: '/projects', fileName: 'index.md', folder: 'projects' };
    }
    if (pathname.startsWith('/certificates')) {
        return { path: '/certificates', fileName: 'gallery.md', folder: 'certificates' };
    }
    if (pathname.startsWith('/experience') || pathname === 'experience.md') {
        return { path: '/experience', fileName: 'experience.md' };
    }
    if (pathname.startsWith('/contact') || pathname === 'contact.md') {
        return { path: '/contact', fileName: 'contact.md' };
    }
    if (pathname.startsWith('/games')) {
        return { path: '/games', fileName: 'mini-games.tsx' };
    }
    if (pathname.startsWith('/terminal')) {
        return { path: '/terminal', fileName: 'terminal.sh' };
    }
    return { path: '/', fileName: 'README.md' };
}

function FileTypeIcon({ fileName }: { fileName: string }) {
    const cls = 'h-3.5 w-3.5 shrink-0';
    if (fileName.endsWith('.json')) {
        return <FileJson className={cls} style={{ color: 'var(--accent-amber)' }} />;
    }
    if (fileName.endsWith('.tsx') || fileName.endsWith('.sh')) {
        return <FileCode2 className={cls} style={{ color: 'var(--accent)' }} />;
    }
    return <FileText className={cls} style={{ color: 'var(--accent)' }} />;
}

interface WorkspaceShellProps {
    children?: React.ReactNode;
    activePathOverride?: string;
    onOpenPath?: (path: string) => void;
    renderPathContent?: (path: string) => React.ReactNode;
}

export function WorkspaceShell({
    children,
    activePathOverride,
    onOpenPath,
    renderPathContent,
}: WorkspaceShellProps) {
    const page = usePage<SharedInertiaProps>();
    const rawPathname = activePathOverride ?? (page.url.split('?')[0] || '/');

    const { locale, dict, switchLocale, site } = useLocale();
    const { prefs, toggleEnabled, playSound } = useAudio();
    const { openPanel: openDeva, state: devaState, isDisabled, enableDeva, reopenIntro } = useDeva();

    const workspaceProjects = useMemo(() => site?.workspaceProjects ?? [], [site?.workspaceProjects]);

    const [sidebarOpen, setSidebarOpen] = useState(true);
    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
    const [projectsExpanded, setProjectsExpanded] = useState(true);
    const [certsExpanded, setCertsExpanded] = useState(true);
    const [terminalOpen, setTerminalOpen] = useState(false);
    const [terminalHeight, setTerminalHeight] = useState(250);
    const [settingsOpen, setSettingsOpen] = useState(false);

    const draggingRef = useRef(false);
    const dragStartYRef = useRef(0);
    const dragStartHeightRef = useRef(250);
    const settingsRef = useRef<HTMLDivElement>(null);

    const currentMeta = useMemo(
        () => resolveWorkspaceFileMeta(rawPathname, workspaceProjects),
        [rawPathname, workspaceProjects]
    );

    const [openTabs, setOpenTabs] = useState<WorkspaceTab[]>(() => {
        const initial: WorkspaceTab[] = [{ path: '/', fileName: 'README.md' }];
        if (currentMeta.path !== '/') {
            initial.push(currentMeta);
        }
        return initial;
    });

    const navigateWorkspacePath = useCallback(
        (targetPath: string, sound: 'navigate' | 'terminalExec' = 'navigate') => {
            playSound(sound);
            setMobileDrawerOpen(false);
            if (onOpenPath) {
                onOpenPath(targetPath);
                return;
            }
            router.visit(targetPath);
        },
        [onOpenPath, playSound]
    );

    useEffect(() => {
        setMobileDrawerOpen(false);
        setOpenTabs((prev) => {
            if (prev.some((t) => t.path === currentMeta.path)) {
                return prev;
            }
            return [...prev, currentMeta];
        });
    }, [currentMeta]);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'b') {
                e.preventDefault();
                setSidebarOpen((prev) => !prev);
            } else if ((e.ctrlKey || e.metaKey) && e.key === '`') {
                e.preventDefault();
                setTerminalOpen((prev) => !prev);
            } else if (e.key === 'Escape') {
                setMobileDrawerOpen(false);
                setSettingsOpen(false);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, []);

    useEffect(() => {
        if (!settingsOpen) return;
        const onMouseDown = (e: MouseEvent) => {
            if (settingsRef.current && !settingsRef.current.contains(e.target as Node)) {
                setSettingsOpen(false);
            }
        };
        document.addEventListener('mousedown', onMouseDown);
        return () => document.removeEventListener('mousedown', onMouseDown);
    }, [settingsOpen]);

    useEffect(() => {
        const onPointerMove = (e: PointerEvent) => {
            if (!draggingRef.current) return;
            const delta = dragStartYRef.current - e.clientY;
            const next = Math.min(440, Math.max(170, dragStartHeightRef.current + delta));
            setTerminalHeight(next);
        };
        const onPointerUp = () => {
            draggingRef.current = false;
        };
        window.addEventListener('pointermove', onPointerMove);
        window.addEventListener('pointerup', onPointerUp);
        return () => {
            window.removeEventListener('pointermove', onPointerMove);
            window.removeEventListener('pointerup', onPointerUp);
        };
    }, []);

    const closeTab = useCallback(
        (tabPath: string, e: React.MouseEvent) => {
            e.preventDefault();
            e.stopPropagation();
            playSound('modalClose');

            setOpenTabs((prev) => {
                if (prev.length <= 1) return prev;
                const filtered = prev.filter((t) => t.path !== tabPath);
                if (tabPath === currentMeta.path && filtered.length > 0) {
                    const nextTab = filtered[filtered.length - 1];
                    if (onOpenPath) {
                        onOpenPath(nextTab.path);
                    } else {
                        router.visit(nextTab.path);
                    }
                }
                return filtered;
            });
        },
        [currentMeta.path, onOpenPath, playSound]
    );

    const terminalSnapshot = useMemo(
        () =>
            site?.terminalSnapshot ?? {
                profile: null,
                skillCategories: [],
                projects: workspaceProjects,
                certificates: [],
                experiences: [],
                socialLinks: site?.socialLinks ?? [],
            },
        [site?.socialLinks, site?.terminalSnapshot, workspaceProjects]
    );

    const activityItems = [
        { key: 'explorer', label: dict.workspace.explorer, icon: Files, action: 'toggle-explorer' as const },
        { key: 'about', label: dict.nav.about, icon: User, href: '/about' },
        { key: 'skills', label: dict.nav.skills, icon: Code2, href: '/skills' },
        { key: 'projects', label: dict.nav.projects, icon: FolderGit2, href: '/projects' },
        { key: 'certificates', label: dict.nav.certificates, icon: Award, href: '/certificates' },
        { key: 'experience', label: dict.nav.experience, icon: Briefcase, href: '/experience' },
        { key: 'contact', label: dict.nav.contact, icon: Mail, href: '/contact' },
    ];

    const renderFileRow = (href: string, fileName: string, indent = false) => {
        const active = currentMeta.path === href;
        return (
            <button
                key={href}
                type="button"
                onClick={() => navigateWorkspacePath(href)}
                className={`flex min-h-8 w-full items-center gap-2 rounded-md text-left transition-colors ${
                    indent ? 'px-2' : 'px-2.5'
                }`}
                style={{
                    backgroundColor: active ? 'var(--accent-muted)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--text-secondary)',
                }}
            >
                <FileTypeIcon fileName={fileName} />
                <span className="truncate">{fileName}</span>
            </button>
        );
    };

    const explorerTreeContent = (
        <div className="flex h-full select-none flex-col">
            <div
                className="flex h-9 shrink-0 items-center justify-between border-b px-3 font-mono text-[11px] font-semibold tracking-wider"
                style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
            >
                <span>{dict.workspace.explorer}</span>
                <button
                    type="button"
                    onClick={() => {
                        setSidebarOpen(false);
                        setMobileDrawerOpen(false);
                    }}
                    aria-label={dict.nav.close}
                    className="rounded p-1 lg:hidden"
                    style={{ color: 'var(--text-secondary)' }}
                >
                    <X className="h-3.5 w-3.5" />
                </button>
            </div>

            <div className="flex-1 overflow-y-auto px-2 py-2.5 text-xs">
                <p
                    className="mb-1.5 flex items-center gap-1.5 px-2 font-mono text-[11px] font-bold tracking-wider"
                    style={{ color: 'var(--text-primary)' }}
                >
                    <ChevronDown className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                    <span>HALODAFFA</span>
                </p>

                <nav aria-label="Workspace file explorer" className="space-y-0.5 pl-1 font-mono text-xs">
                    {renderFileRow('/', 'README.md')}
                    {renderFileRow('/about', 'about.md')}
                    {renderFileRow('/skills', 'skills.json')}

                    {/* projects/ folder */}
                    <div>
                        <div className="flex items-center">
                            <button
                                type="button"
                                onClick={() => setProjectsExpanded((v) => !v)}
                                className="flex min-h-8 flex-1 items-center gap-1.5 rounded-md px-2 text-left transition-colors hover:bg-black/5"
                                style={{
                                    color: currentMeta.folder === 'projects' ? 'var(--text-primary)' : 'var(--text-secondary)',
                                }}
                            >
                                {projectsExpanded ? (
                                    <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                                ) : (
                                    <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                                )}
                                {projectsExpanded ? (
                                    <FolderOpen className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                                ) : (
                                    <Folder className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                                )}
                                <span className="truncate">projects/</span>
                            </button>
                        </div>

                        {projectsExpanded && (
                            <div className="ml-4 space-y-0.5 border-l pl-2" style={{ borderColor: 'var(--border-subtle)' }}>
                                {renderFileRow('/projects', 'index.md', true)}
                                {workspaceProjects.map((proj) =>
                                    renderFileRow(`/projects/${proj.slug}`, `${proj.slug}.md`, true)
                                )}
                            </div>
                        )}
                    </div>

                    {/* certificates/ folder */}
                    <div>
                        <button
                            type="button"
                            onClick={() => setCertsExpanded((v) => !v)}
                            className="flex min-h-8 w-full items-center gap-1.5 rounded-md px-2 text-left transition-colors hover:bg-black/5"
                            style={{
                                color: currentMeta.folder === 'certificates' ? 'var(--text-primary)' : 'var(--text-secondary)',
                            }}
                        >
                            {certsExpanded ? (
                                <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                            ) : (
                                <ChevronRight className="h-3.5 w-3.5 shrink-0" />
                            )}
                            {certsExpanded ? (
                                <FolderOpen className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-amber)' }} />
                            ) : (
                                <Folder className="h-3.5 w-3.5 shrink-0" style={{ color: 'var(--accent-amber)' }} />
                            )}
                            <span className="truncate">certificates/</span>
                        </button>
                        {certsExpanded && (
                            <div className="ml-4 space-y-0.5 border-l pl-2" style={{ borderColor: 'var(--border-subtle)' }}>
                                {renderFileRow('/certificates', 'gallery.md', true)}
                            </div>
                        )}
                    </div>

                    {renderFileRow('/experience', 'experience.md')}
                    {renderFileRow('/contact', 'contact.md')}
                </nav>
            </div>
        </div>
    );

    const renderedBody = renderPathContent ? renderPathContent(currentMeta.path) : children;

    return (
        <div className="flex h-dvh w-full flex-col overflow-hidden" style={{ backgroundColor: 'var(--bg-canvas)' }}>
            {/* Top Workspace Bar */}
            <header
                className="flex h-11 shrink-0 items-center justify-between gap-2 border-b px-2.5 sm:px-4"
                style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                }}
            >
                <div className="flex min-w-0 items-center gap-2">
                    <button
                        type="button"
                        onClick={() => {
                            setMobileDrawerOpen((v) => !v);
                            playSound('notify');
                        }}
                        aria-label={dict.workspace.toggleExplorer}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-md lg:hidden"
                        style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-primary)' }}
                    >
                        <PanelLeft className="h-4 w-4" />
                    </button>

                    <Link
                        href="/"
                        onClick={() => playSound('navigate')}
                        className="inline-flex min-w-0 items-center gap-2 rounded-md px-1 py-0.5"
                    >
                        <HaloDaffaLogo size="sm" />
                        <span className="truncate font-mono text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
                            HaloDaffa
                        </span>
                        <span className="hidden truncate font-mono text-[11px] sm:inline" style={{ color: 'var(--text-muted)' }}>
                            // Workspace
                        </span>
                    </Link>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                    <Link
                        href="/"
                        onClick={() => playSound('navigate')}
                        className="inline-flex h-8 items-center gap-1.5 rounded-md border px-2.5 font-mono text-[11px] font-semibold transition-colors hover:opacity-90"
                        style={{
                            backgroundColor: 'var(--bg-panel)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-primary)',
                        }}
                    >
                        <LayoutTemplate className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                        <span className="hidden sm:inline">{dict.workspace.cleanMode}</span>
                    </Link>

                    {/* Language Switcher (ID | EN) */}
                    <div
                        role="group"
                        aria-label="Language switcher"
                        className="inline-flex h-8 items-center rounded-md p-0.5 font-mono text-[11px]"
                        style={{ backgroundColor: 'var(--bg-panel)' }}
                    >
                        <button
                            type="button"
                            onClick={() => {
                                playSound('notify');
                                switchLocale('id');
                            }}
                            aria-pressed={locale === 'id'}
                            className="h-7 rounded px-2 font-semibold transition-colors"
                            style={{
                                backgroundColor: locale === 'id' ? 'var(--accent-solid)' : 'transparent',
                                color: locale === 'id' ? 'var(--accent-solid-ink)' : 'var(--text-secondary)',
                            }}
                        >
                            ID
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                playSound('notify');
                                switchLocale('en');
                            }}
                            aria-pressed={locale === 'en'}
                            className="h-7 rounded px-2 font-semibold transition-colors"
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
                        onClick={() => {
                            setTerminalOpen((v) => !v);
                            playSound('terminalExec');
                        }}
                        aria-pressed={terminalOpen}
                        aria-label={dict.workspace.integratedTerminal}
                        className="inline-flex h-8 items-center gap-1 rounded-md px-2 font-mono text-[11px] font-medium"
                        style={{
                            backgroundColor: terminalOpen ? 'var(--accent-muted)' : 'var(--bg-panel)',
                            color: terminalOpen ? 'var(--accent)' : 'var(--text-secondary)',
                        }}
                    >
                        <TerminalIcon className="h-3.5 w-3.5" />
                        <span className="hidden md:inline">Terminal</span>
                    </button>

                    <div className="hidden sm:block">
                        <AudioControls />
                    </div>
                </div>
            </header>

            {/* Main IDE Body */}
            <div className="relative flex min-h-0 flex-1 overflow-hidden">
                {/* Desktop Activity Bar */}
                <aside
                    aria-label="Workspace activity bar"
                    className="hidden w-12 shrink-0 flex-col items-center justify-between border-r py-2 lg:flex"
                    style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-subtle)',
                    }}
                >
                    <div className="flex flex-col items-center gap-1">
                        {activityItems.map((item) => {
                            const Icon = item.icon;
                            if (item.action === 'toggle-explorer') {
                                return (
                                    <button
                                        key={item.key}
                                        type="button"
                                        onClick={() => {
                                            setSidebarOpen((v) => !v);
                                            playSound('notify');
                                        }}
                                        aria-label={item.label}
                                        aria-pressed={sidebarOpen}
                                        title={`${item.label} (Ctrl+B)`}
                                        className="relative flex h-10 w-10 items-center justify-center rounded-md transition-colors hover:bg-black/5"
                                        style={{
                                            color: sidebarOpen ? 'var(--accent)' : 'var(--text-secondary)',
                                            backgroundColor: sidebarOpen ? 'var(--accent-muted)' : 'transparent',
                                        }}
                                    >
                                        <Icon className="h-4.5 w-4.5" />
                                    </button>
                                );
                            }
                            const active =
                                currentMeta.path === item.href ||
                                (item.href !== '/' && currentMeta.path.startsWith(item.href!));
                            return (
                                <button
                                    key={item.key}
                                    type="button"
                                    onClick={() => navigateWorkspacePath(item.href!)}
                                    aria-label={item.label}
                                    title={item.label}
                                    className="relative flex h-10 w-10 items-center justify-center rounded-md transition-colors hover:bg-black/5"
                                    style={{
                                        color: active ? 'var(--accent)' : 'var(--text-secondary)',
                                        backgroundColor: active ? 'var(--accent-muted)' : 'transparent',
                                    }}
                                >
                                    {active && (
                                        <span
                                            className="absolute bottom-2 left-0 top-2 w-0.5 rounded-r"
                                            style={{ backgroundColor: 'var(--accent)' }}
                                        />
                                    )}
                                    <Icon className="h-4.5 w-4.5" />
                                </button>
                            );
                        })}
                        <Link
                            href="/games"
                            onClick={() => playSound('navigate')}
                            aria-label={dict.nav.games}
                            title={dict.nav.games}
                            className="relative flex h-10 w-10 items-center justify-center rounded-md transition-colors hover:bg-black/5"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            <Gamepad2 className="h-4.5 w-4.5" />
                        </Link>
                    </div>

                    <div ref={settingsRef} className="relative flex flex-col items-center gap-1">
                        <button
                            type="button"
                            onClick={() => {
                                setTerminalOpen((v) => !v);
                                playSound('terminalExec');
                            }}
                            aria-label={dict.workspace.integratedTerminal}
                            title={`${dict.workspace.integratedTerminal} (Ctrl+\`)`}
                            className="flex h-10 w-10 items-center justify-center rounded-md transition-colors hover:bg-black/5"
                            style={{
                                color: terminalOpen ? 'var(--accent)' : 'var(--text-secondary)',
                                backgroundColor: terminalOpen ? 'var(--accent-muted)' : 'transparent',
                            }}
                        >
                            <TerminalIcon className="h-4.5 w-4.5" />
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setSettingsOpen((v) => !v);
                                playSound('modalOpen');
                            }}
                            aria-label={dict.workspace.settingsTitle}
                            aria-expanded={settingsOpen}
                            title={dict.workspace.settingsTitle}
                            className="flex h-10 w-10 items-center justify-center rounded-md transition-colors hover:bg-black/5"
                            style={{
                                color: settingsOpen ? 'var(--accent)' : 'var(--text-secondary)',
                                backgroundColor: settingsOpen ? 'var(--accent-muted)' : 'transparent',
                            }}
                        >
                            <Settings className="h-4.5 w-4.5" />
                        </button>

                        {settingsOpen && (
                            <div
                                role="dialog"
                                aria-label={dict.workspace.settingsTitle}
                                className="absolute bottom-2 left-13 z-50 w-64 rounded-xl border p-3.5 text-xs shadow-2xl"
                                style={{
                                    backgroundColor: 'var(--bg-elevated)',
                                    borderColor: 'var(--border-subtle)',
                                }}
                            >
                                <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                                    {dict.workspace.settingsTitle}
                                </p>
                                <div className="space-y-2.5">
                                    <Link
                                        href="/"
                                        onClick={() => playSound('navigate')}
                                        className="flex min-h-8 w-full items-center justify-between rounded-md px-2.5 font-mono text-[11px]"
                                        style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-primary)' }}
                                    >
                                        <span>{dict.workspace.cleanMode}</span>
                                        <LayoutTemplate className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />
                                    </Link>
                                    <div className="flex items-center justify-between border-t pt-2.5" style={{ borderColor: 'var(--border-subtle)' }}>
                                        <span>{prefs.enabled ? dict.audio.soundOn : dict.audio.soundOff}</span>
                                        <button
                                            type="button"
                                            onClick={toggleEnabled}
                                            className="inline-flex min-h-8 items-center gap-1 rounded-md px-2.5"
                                            style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--accent)' }}
                                        >
                                            {prefs.enabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
                                            <span>{prefs.enabled ? 'ON' : 'OFF'}</span>
                                        </button>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSettingsOpen(false);
                                            reopenIntro();
                                        }}
                                        className="min-h-8 w-full rounded-md px-2.5 text-left font-mono text-[11px]"
                                        style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-primary)' }}
                                    >
                                        {dict.common.replayIntro}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </aside>

                {/* Desktop Collapsible Explorer Sidebar */}
                {sidebarOpen && (
                    <aside
                        aria-label="Workspace explorer sidebar"
                        className="hidden w-60 shrink-0 border-r lg:block"
                        style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)',
                        }}
                    >
                        {explorerTreeContent}
                    </aside>
                )}

                {/* Mobile Explorer Drawer Overlay */}
                <AnimatePresence>
                    {mobileDrawerOpen && (
                        <>
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setMobileDrawerOpen(false)}
                                className="fixed inset-0 z-40 bg-[#252821]/30 lg:hidden"
                            />
                            <motion.aside
                                initial={{ x: '-100%' }}
                                animate={{ x: 0 }}
                                exit={{ x: '-100%' }}
                                transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                                className="fixed inset-y-0 left-0 z-50 w-72 border-r lg:hidden"
                                style={{
                                    backgroundColor: 'var(--bg-surface)',
                                    borderColor: 'var(--border-subtle)',
                                }}
                            >
                                {explorerTreeContent}
                            </motion.aside>
                        </>
                    )}
                </AnimatePresence>

                {/* Editor Area + Optional Integrated Bottom Terminal */}
                <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
                    {/* Scrollable Editor Tab Bar */}
                    <div
                        role="tablist"
                        aria-label="Open workspace tabs"
                        className="flex h-9 shrink-0 items-center overflow-x-auto border-b"
                        style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-subtle)',
                        }}
                    >
                        {openTabs.map((tab) => {
                            const active = tab.path === currentMeta.path;
                            return (
                                <div
                                    key={tab.path}
                                    className="group relative flex h-full shrink-0 items-center border-r"
                                    style={{
                                        backgroundColor: active ? 'var(--bg-canvas)' : 'transparent',
                                        borderColor: 'var(--border-subtle)',
                                    }}
                                >
                                    {active && (
                                        <span
                                            className="absolute inset-x-0 top-0 h-0.5"
                                            style={{ backgroundColor: 'var(--accent)' }}
                                        />
                                    )}
                                    <button
                                        type="button"
                                        role="tab"
                                        aria-selected={active}
                                        onClick={() => navigateWorkspacePath(tab.path)}
                                        className="flex h-full items-center gap-2 pl-3 pr-2 font-mono text-xs transition-colors"
                                        style={{ color: active ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                                    >
                                        <FileTypeIcon fileName={tab.fileName} />
                                        <span>{tab.fileName}</span>
                                    </button>
                                    {openTabs.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={(e) => closeTab(tab.path, e)}
                                            aria-label={`${dict.workspace.closeTab} ${tab.fileName}`}
                                            className="mr-1.5 inline-flex h-5 w-5 items-center justify-center rounded hover:bg-black/5"
                                            style={{ color: 'var(--text-muted)' }}
                                        >
                                            <X className="h-3 w-3" />
                                        </button>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* Breadcrumb Strip */}
                    <nav
                        aria-label="Workspace breadcrumb"
                        className="flex h-7 shrink-0 items-center justify-between gap-2 overflow-x-auto border-b px-3 font-mono text-[11px]"
                        style={{
                            backgroundColor: 'var(--bg-canvas)',
                            borderColor: 'var(--border-subtle)',
                            color: 'var(--text-secondary)',
                        }}
                    >
                        <div className="flex items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => navigateWorkspacePath('/')}
                                className="hover:underline"
                                style={{ color: 'var(--accent)' }}
                            >
                                {dict.workspace.breadcrumbsRoot}
                            </button>
                            <span aria-hidden="true">/</span>
                            {currentMeta.folder && (
                                <>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            navigateWorkspacePath(
                                                currentMeta.folder === 'projects' ? '/projects' : '/certificates'
                                            )
                                        }
                                        className="hover:underline"
                                    >
                                        {currentMeta.folder}
                                    </button>
                                    <span aria-hidden="true">/</span>
                                </>
                            )}
                            <span style={{ color: 'var(--text-primary)' }}>{currentMeta.fileName}</span>
                        </div>

                        <Link
                            href={currentMeta.path}
                            onClick={() => playSound('navigate')}
                            className="hidden shrink-0 text-[10px] hover:underline sm:inline"
                            style={{ color: 'var(--accent-amber)' }}
                        >
                            {locale === 'en' ? 'Open standalone page ↗' : 'Buka halaman penuh ↗'}
                        </Link>
                    </nav>

                    {/* Scrollable Editor Content Canvas */}
                    <main id="main-content" className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
                        <motion.div
                            key={currentMeta.path}
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="mx-auto w-full max-w-[78rem] px-4 py-6 sm:px-8 sm:py-8"
                        >
                            {renderedBody}
                        </motion.div>
                    </main>

                    {/* Integrated Bottom Terminal */}
                    <AnimatePresence>
                        {terminalOpen && (
                            <motion.section
                                aria-label={dict.workspace.integratedTerminal}
                                initial={{ opacity: 0, y: 24 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 24 }}
                                transition={{ duration: 0.2 }}
                                className="flex h-[44dvh] shrink-0 flex-col border-t lg:h-[var(--term-h)]"
                                style={{
                                    backgroundColor: 'var(--bg-surface)',
                                    borderColor: 'var(--border-subtle)',
                                    ['--term-h' as string]: `${terminalHeight}px`,
                                }}
                            >
                                <div
                                    onPointerDown={(e) => {
                                        draggingRef.current = true;
                                        dragStartYRef.current = e.clientY;
                                        dragStartHeightRef.current = terminalHeight;
                                    }}
                                    title={dict.workspace.resizeHint}
                                    className="hidden h-2 cursor-ns-resize items-center justify-center border-b lg:flex"
                                    style={{ borderColor: 'var(--border-subtle)', backgroundColor: 'var(--bg-panel)' }}
                                >
                                    <GripHorizontal className="h-3 w-3" style={{ color: 'var(--border-strong)' }} />
                                </div>

                                <div
                                    className="flex h-8 shrink-0 items-center justify-between border-b px-3 font-mono text-[11px]"
                                    style={{ borderColor: 'var(--border-subtle)' }}
                                >
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                                            {dict.workspace.integratedTerminal}
                                        </span>
                                        <span className="hidden sm:inline" style={{ color: 'var(--text-muted)' }}>
                                            visitor@halodaffa
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <button
                                            type="button"
                                            onClick={() => setTerminalHeight((h) => Math.min(440, h + 40))}
                                            aria-label="Increase terminal height"
                                            className="hidden rounded px-1.5 py-0.5 hover:bg-black/5 lg:inline-block"
                                            style={{ color: 'var(--text-secondary)' }}
                                        >
                                            +
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setTerminalHeight((h) => Math.max(170, h - 40))}
                                            aria-label="Decrease terminal height"
                                            className="hidden rounded px-1.5 py-0.5 hover:bg-black/5 lg:inline-block"
                                            style={{ color: 'var(--text-secondary)' }}
                                        >
                                            -
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setTerminalOpen(false);
                                                playSound('modalClose');
                                            }}
                                            aria-label={dict.workspace.closeTerminal}
                                            className="inline-flex h-6 w-6 items-center justify-center rounded hover:bg-black/5"
                                            style={{ color: 'var(--text-secondary)' }}
                                        >
                                            <X className="h-3.5 w-3.5" />
                                        </button>
                                    </div>
                                </div>

                                <div className="min-h-0 flex-1 p-2.5 sm:p-3">
                                    <SafeTerminalConsole
                                        terminalData={terminalSnapshot}
                                        compact
                                        onExitTerminal={() => setTerminalOpen(false)}
                                    />
                                </div>
                            </motion.section>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            {/* Minimal Status Bar */}
            <footer
                aria-label="Workspace status bar"
                className="flex h-7 shrink-0 items-center justify-between gap-2 border-t px-3 font-mono text-[11px]"
                style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                    color: 'var(--text-secondary)',
                    paddingBottom: 'env(safe-area-inset-bottom)',
                }}
            >
                <div className="flex min-w-0 items-center gap-3 overflow-hidden">
                    <span className="font-semibold" style={{ color: 'var(--accent)' }}>
                        HaloDaffa
                    </span>
                    <span className="hidden truncate sm:inline">
                        {currentMeta.folder ? `${currentMeta.folder}/${currentMeta.fileName}` : currentMeta.fileName}
                    </span>
                    <span className="hidden truncate md:inline">• {dict.workspace.portfolioStatus}</span>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                    <button
                        type="button"
                        onClick={() => {
                            setTerminalOpen((v) => !v);
                            playSound('terminalExec');
                        }}
                        className="hover:underline"
                        style={{ color: terminalOpen ? 'var(--accent)' : 'var(--text-secondary)' }}
                    >
                        {terminalOpen ? dict.workspace.terminalOpen : dict.workspace.terminalClosed}
                    </button>
                    <button
                        type="button"
                        onClick={toggleEnabled}
                        className="hidden hover:underline sm:inline"
                    >
                        {prefs.enabled ? dict.audio.soundOn : dict.audio.soundOff}
                    </button>
                    <button
                        type="button"
                        onClick={() => switchLocale(locale === 'id' ? 'en' : 'id')}
                        className="font-semibold hover:underline"
                        style={{ color: 'var(--text-primary)' }}
                    >
                        {locale.toUpperCase()}
                    </button>
                    <button
                        type="button"
                        onClick={isDisabled ? enableDeva : openDeva}
                        className="font-semibold hover:underline"
                        style={{ color: 'var(--accent-ink)' }}
                    >
                        {isDisabled ? dict.deva.enableDeva : `Deva (${dict.deva.states[devaState] ?? devaState})`}
                    </button>
                </div>
            </footer>
        </div>
    );
}

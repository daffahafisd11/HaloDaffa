import { Link, usePage } from '@inertiajs/react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { Code2, Gamepad2, Menu, Terminal as TerminalIcon, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { FloatingNumbersBackdrop } from '@/components/FloatingNumbersBackdrop';
import { HaloDaffaLogo } from '@/components/HaloDaffaLogo';
import { AudioProvider, useAudio } from '@/features/audio/AudioContext';
import { AudioControls } from '@/features/audio/AudioControls';
import { DevaAssistantPanel } from '@/features/deva/components/DevaAssistantPanel';
import { DevaBootIntro } from '@/features/deva/components/DevaBootIntro';
import { DevaCharacter } from '@/features/deva/components/DevaCharacter';
import { DevaLoadingScreen } from '@/features/deva/components/DevaLoadingScreen';
import { DevaProvider, useDeva } from '@/features/deva/hooks/useDeva';
import { SharedInertiaProps, useLocale } from '@/hooks/useLocale';
import { ViewModeProvider } from '@/hooks/useViewMode';

function LayoutShell({ children }: { children: React.ReactNode }) {
    const page = usePage<SharedInertiaProps>();
    const pathname = page.url.split('?')[0] || '/';
    const isHome = pathname === '/';
    const isWorkspaceRoute = pathname.startsWith('/workspace');

    const { locale, dict, switchLocale, pick, site } = useLocale();
    const { playSound } = useAudio();
    const {
        appLoading,
        finishAppLoading,
        reopenIntro,
        isDisabled,
        enableDeva,
        isOpen: devaOpen,
        openPanel: openDeva,
        closePanel: closeDeva,
        state: devaState,
    } = useDeva();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const navItems = [
        { href: '/', label: dict.nav.home },
        { href: '/about', label: dict.nav.about },
        { href: '/skills', label: dict.nav.skills },
        { href: '/projects', label: dict.nav.projects },
        { href: '/certificates', label: dict.nav.certificates },
        { href: '/experience', label: dict.nav.experience },
        { href: '/contact', label: dict.nav.contact },
    ];

    const mobileBottomNav = [
        { href: '/', label: dict.nav.home },
        { href: '/projects', label: dict.nav.projects },
        { href: '/terminal', label: dict.nav.terminal },
        { href: '/games', label: dict.nav.games },
        { href: '/contact', label: dict.nav.contact },
    ];

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [pathname]);

    useEffect(() => {
        if (!mobileMenuOpen) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setMobileMenuOpen(false);
                playSound('modalClose');
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [mobileMenuOpen, playSound]);

    const footerTagline = pick(
        site?.settings?.footer_tagline?.id,
        site?.settings?.footer_tagline?.en,
        'Daffa Hafisd Prabowo'
    );

    const isActiveLink = (href: string) =>
        href === '/' ? pathname === '/' : pathname.startsWith(href);

    if (isWorkspaceRoute) {
        return (
            <>
                {children}
                <DevaLoadingScreen visible={appLoading} onComplete={finishAppLoading} />
                <DevaBootIntro />
                <DevaAssistantPanel />
            </>
        );
    }

    return (
        <div
            className="relative flex min-h-dvh flex-col overflow-x-clip"
            style={{ backgroundColor: 'var(--bg-canvas)' }}
        >
            <FloatingNumbersBackdrop />

            <a
                href="#main-content"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:px-4 focus:py-2 focus:text-sm focus:font-semibold"
                style={{
                    backgroundColor: 'var(--accent-solid)',
                    color: 'var(--accent-solid-ink)',
                }}
            >
                {dict.nav.skipToMain}
            </a>

            <header
                className="sticky top-0 z-30 border-b backdrop-blur-md"
                style={{
                    backgroundColor: 'rgba(246, 245, 241, 0.90)',
                    borderColor: 'var(--border-subtle)',
                }}
            >
                <div className="mx-auto flex h-16 w-full max-w-[82rem] items-center justify-between gap-1.5 px-2.5 sm:gap-2.5 sm:px-6 lg:px-5 xl:px-10">
                    <Link
                        href="/"
                        onClick={() => playSound('navigate')}
                        className="inline-flex min-w-0 shrink-0 items-center gap-2 rounded-lg py-1 pr-1 sm:gap-2.5 sm:pr-2"
                    >
                        <HaloDaffaLogo size="md" />
                        <span className="flex min-w-0 flex-col leading-tight">
                            <span className="truncate text-sm font-bold tracking-tight" style={{ color: 'var(--text-primary)' }}>
                                HaloDaffa
                            </span>
                            <span className="hidden truncate text-[11px] sm:block lg:hidden 2xl:block" style={{ color: 'var(--text-secondary)' }}>
                                Daffa Hafisd Prabowo
                            </span>
                        </span>
                    </Link>

                    <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
                        {navItems.map((item) => {
                            const active = isActiveLink(item.href);
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => playSound('navigate')}
                                    aria-current={active ? 'page' : undefined}
                                    className="relative inline-flex h-10 items-center whitespace-nowrap rounded-lg px-2 text-xs font-medium transition-colors xl:px-2.5 2xl:px-3 xl:text-[13px]"
                                    style={{
                                        color: active ? 'var(--accent)' : 'var(--text-secondary)',
                                    }}
                                >
                                    {active && (
                                        <motion.span
                                            layoutId="public-nav-active"
                                            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                                            className="absolute inset-0 rounded-lg"
                                            style={{ backgroundColor: 'var(--accent-muted)' }}
                                        />
                                    )}
                                    <span className="relative z-10">{item.label}</span>
                                </Link>
                            );
                        })}
                    </nav>

                    <div className="flex shrink-0 items-center gap-1 sm:gap-1.5">
                        <Link
                            href="/workspace"
                            onClick={() => playSound('navigate')}
                            className="inline-flex h-9 items-center justify-center gap-1.5 rounded-lg border px-2 font-mono text-xs font-semibold transition-colors hover:opacity-90 sm:h-10 sm:px-2.5"
                            style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-subtle)',
                                color: 'var(--accent)',
                            }}
                            title={dict.workspace.workspaceMode}
                        >
                            <Code2 className="h-3.5 w-3.5" />
                            <span className="hidden sm:inline lg:hidden xl:inline">Workspace</span>
                        </Link>

                        {/* Bilingual Language Switcher (ID | EN) */}
                        <div
                            role="group"
                            aria-label="Language switcher"
                            className="inline-flex h-9 items-center rounded-lg p-0.5 font-mono text-xs sm:h-10"
                            style={{ backgroundColor: 'var(--bg-panel)' }}
                        >
                            <button
                                type="button"
                                onClick={() => {
                                    playSound('notify');
                                    switchLocale('id');
                                }}
                                aria-pressed={locale === 'id'}
                                className="h-8 rounded-md px-1.5 font-semibold transition-colors sm:h-9 sm:px-2.5"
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
                                className="h-8 rounded-md px-1.5 font-semibold transition-colors sm:h-9 sm:px-2.5"
                                style={{
                                    backgroundColor: locale === 'en' ? 'var(--accent-solid)' : 'transparent',
                                    color: locale === 'en' ? 'var(--accent-solid-ink)' : 'var(--text-secondary)',
                                }}
                            >
                                EN
                            </button>
                        </div>

                        <Link
                            href="/games"
                            onClick={() => playSound('navigate')}
                            aria-label={dict.nav.games}
                            title={dict.nav.games}
                            className="hidden h-10 items-center gap-1.5 rounded-lg px-2 text-xs font-semibold transition-colors lg:inline-flex xl:px-2.5 2xl:px-3"
                            style={{
                                backgroundColor: isActiveLink('/games') ? 'var(--accent-muted)' : 'var(--bg-panel)',
                                color: isActiveLink('/games') ? 'var(--accent)' : 'var(--text-primary)',
                            }}
                        >
                            <Gamepad2 className="h-4 w-4 shrink-0" />
                            <span className="hidden xl:inline">{dict.nav.games}</span>
                        </Link>

                        <Link
                            href="/terminal"
                            onClick={() => playSound('terminalExec')}
                            aria-label={dict.nav.terminal}
                            title={dict.nav.terminal}
                            className="hidden h-10 items-center gap-1.5 rounded-lg px-2 font-mono text-xs font-semibold transition-colors lg:inline-flex xl:px-2.5 2xl:px-3"
                            style={{
                                backgroundColor: isActiveLink('/terminal') ? 'var(--accent-solid)' : 'var(--bg-panel)',
                                color: isActiveLink('/terminal') ? 'var(--accent-solid-ink)' : 'var(--text-primary)',
                            }}
                        >
                            <TerminalIcon className="h-3.5 w-3.5 shrink-0" />
                            <span className="hidden xl:inline">{dict.nav.terminal}</span>
                        </Link>

                        <AudioControls />

                        <button
                            type="button"
                            onClick={() => {
                                const next = !mobileMenuOpen;
                                setMobileMenuOpen(next);
                                playSound(next ? 'modalOpen' : 'modalClose');
                            }}
                            aria-expanded={mobileMenuOpen}
                            aria-controls="mobile-nav-drawer"
                            aria-label={mobileMenuOpen ? dict.nav.close : dict.nav.menu}
                            className="inline-flex h-9 items-center gap-1.5 rounded-lg px-2.5 text-xs font-semibold sm:h-10 sm:px-3 lg:hidden"
                            style={{
                                backgroundColor: 'var(--bg-panel)',
                                color: 'var(--text-primary)',
                            }}
                        >
                            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                            <span className="hidden sm:inline">{mobileMenuOpen ? dict.nav.close : dict.nav.menu}</span>
                        </button>
                    </div>
                </div>

                <AnimatePresence>
                    {mobileMenuOpen && (
                        <motion.nav
                            id="mobile-nav-drawer"
                            aria-label="Mobile menu"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden border-t lg:hidden"
                            style={{
                                backgroundColor: 'var(--bg-surface)',
                                borderColor: 'var(--border-subtle)',
                            }}
                        >
                            <div className="grid grid-cols-2 gap-2 px-4 py-3">
                                {navItems.map((item) => {
                                    const active = isActiveLink(item.href);
                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            onClick={() => playSound('navigate')}
                                            className="flex min-h-11 items-center rounded-lg px-3 text-sm font-medium"
                                            style={{
                                                backgroundColor: active ? 'var(--accent-muted)' : 'var(--bg-panel)',
                                                color: active ? 'var(--accent)' : 'var(--text-primary)',
                                            }}
                                        >
                                            {item.label}
                                        </Link>
                                    );
                                })}
                                <Link
                                    href="/games"
                                    onClick={() => playSound('navigate')}
                                    className="flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-medium"
                                    style={{
                                        backgroundColor: isActiveLink('/games') ? 'var(--accent-muted)' : 'var(--bg-panel)',
                                        color: isActiveLink('/games') ? 'var(--accent)' : 'var(--text-primary)',
                                    }}
                                >
                                    <Gamepad2 className="h-4 w-4" />
                                    <span>{dict.nav.games}</span>
                                </Link>
                                <Link
                                    href="/workspace"
                                    onClick={() => playSound('navigate')}
                                    className="flex min-h-11 items-center gap-2 rounded-lg px-3 font-mono text-sm font-medium"
                                    style={{
                                        backgroundColor: isActiveLink('/workspace') ? 'var(--accent-muted)' : 'var(--bg-panel)',
                                        color: isActiveLink('/workspace') ? 'var(--accent)' : 'var(--text-primary)',
                                    }}
                                >
                                    <Code2 className="h-4 w-4" />
                                    <span>Workspace</span>
                                </Link>
                                <Link
                                    href="/terminal"
                                    onClick={() => playSound('terminalExec')}
                                    className="flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 font-mono text-sm font-semibold"
                                    style={{
                                        backgroundColor: isActiveLink('/terminal') ? 'var(--accent-solid)' : 'var(--bg-panel)',
                                        color: isActiveLink('/terminal') ? 'var(--accent-solid-ink)' : 'var(--accent)',
                                    }}
                                >
                                    <TerminalIcon className="h-4 w-4" />
                                    <span>{dict.nav.terminal}</span>
                                </Link>
                            </div>
                        </motion.nav>
                    )}
                </AnimatePresence>
            </header>

            <main
                id="main-content"
                className={
                    isHome
                        ? 'relative z-10 w-full flex-1 pb-24 lg:pb-12'
                        : 'relative z-10 mx-auto w-full max-w-[82rem] flex-1 px-4 pt-8 pb-24 sm:px-8 sm:pt-12 lg:px-10 lg:py-12'
                }
            >
                {children}
            </main>

            <footer
                className="relative z-10 border-t pb-20 lg:pb-0"
                style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                }}
            >
                <div className="mx-auto flex w-full max-w-[82rem] flex-col gap-5 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-10">
                    <div className="flex items-center gap-3">
                        <HaloDaffaLogo size="sm" />
                        <div>
                            <p className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>
                                HaloDaffa
                            </p>
                            <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                                {footerTagline}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 text-xs lg:pr-44">
                        <Link
                            href="/projects"
                            onClick={() => playSound('navigate')}
                            className="py-1 underline-offset-4 hover:underline"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            {dict.nav.projects}
                        </Link>
                        <Link
                            href="/certificates"
                            onClick={() => playSound('navigate')}
                            className="py-1 underline-offset-4 hover:underline"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            {dict.nav.certificates}
                        </Link>
                        <Link
                            href="/workspace"
                            onClick={() => playSound('navigate')}
                            className="py-1 font-mono underline-offset-4 hover:underline"
                            style={{ color: 'var(--accent)' }}
                        >
                            Workspace
                        </Link>
                        <Link
                            href="/terminal"
                            onClick={() => playSound('terminalExec')}
                            className="py-1 underline-offset-4 hover:underline"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            {dict.nav.terminal}
                        </Link>
                        <Link
                            href="/games"
                            onClick={() => playSound('navigate')}
                            className="py-1 underline-offset-4 hover:underline"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            {dict.nav.games}
                        </Link>
                        <Link
                            href="/contact"
                            onClick={() => playSound('navigate')}
                            className="py-1 underline-offset-4 hover:underline"
                            style={{ color: 'var(--text-secondary)' }}
                        >
                            {dict.nav.contact}
                        </Link>
                        <button
                            type="button"
                            onClick={reopenIntro}
                            className="min-h-9 rounded-lg px-2.5 py-1.5 font-mono text-[11px]"
                            style={{
                                backgroundColor: 'var(--bg-panel)',
                                color: 'var(--accent-ink)',
                            }}
                        >
                            {dict.common.replayIntro}
                        </button>
                        {isDisabled && (
                            <button
                                type="button"
                                onClick={enableDeva}
                                className="min-h-9 rounded-lg border px-2.5 py-1.5 font-mono text-[11px]"
                                style={{
                                    backgroundColor: 'var(--bg-surface)',
                                    borderColor: 'var(--border-subtle)',
                                    color: 'var(--accent-ink)',
                                }}
                            >
                                {dict.deva.enableDeva}
                            </button>
                        )}
                    </div>
                </div>
            </footer>

            <nav
                aria-label="Mobile quick navigation"
                className="fixed inset-x-0 bottom-0 z-30 border-t lg:hidden"
                style={{
                    backgroundColor: 'rgba(255, 255, 255, 0.96)',
                    borderColor: 'var(--border-subtle)',
                    paddingBottom: 'env(safe-area-inset-bottom)',
                }}
            >
                <div className={`grid ${isDisabled ? 'grid-cols-5' : 'grid-cols-6'}`}>
                    {mobileBottomNav.map((item) => {
                        const active = isActiveLink(item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => playSound(item.href === '/terminal' ? 'terminalExec' : 'navigate')}
                                className="flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 text-[11px] font-medium"
                                style={{
                                    color: active ? 'var(--accent)' : 'var(--text-secondary)',
                                    backgroundColor: active ? 'var(--accent-muted)' : 'transparent',
                                }}
                            >
                                <span className="truncate">{item.label}</span>
                            </Link>
                        );
                    })}
                    {!isDisabled && (
                        <button
                            type="button"
                            onClick={() => (devaOpen ? closeDeva() : openDeva())}
                            aria-expanded={devaOpen}
                            aria-label={devaOpen ? dict.deva.closeLabel : dict.deva.openLabel}
                            className="flex min-h-14 flex-col items-center justify-center gap-0.5 px-1 text-[11px] font-semibold"
                            style={{
                                color: devaOpen ? 'var(--accent)' : 'var(--accent-ink)',
                                backgroundColor: devaOpen ? 'var(--accent-muted)' : 'transparent',
                            }}
                        >
                            <DevaCharacter state={devaState} size="xs" />
                            <span className="truncate">Deva</span>
                        </button>
                    )}
                </div>
            </nav>

            <DevaLoadingScreen visible={appLoading} onComplete={finishAppLoading} />
            <DevaBootIntro />
            <DevaAssistantPanel />
        </div>
    );
}

export function PublicLayout({ children }: { children: React.ReactNode }) {
    return (
        <MotionConfig reducedMotion="user">
            <ViewModeProvider>
                <AudioProvider>
                    <DevaProvider>
                        <LayoutShell>{children}</LayoutShell>
                    </DevaProvider>
                </AudioProvider>
            </ViewModeProvider>
        </MotionConfig>
    );
}

import { router, usePage } from '@inertiajs/react';
import { useCallback, useEffect } from 'react';
import { AppLocale, DictionarySchema, TRANSLATIONS } from '@/i18n/messages';

import { ProfileRecord, SkillCategoryRecord } from '@/types/portfolio';

export interface WorkspaceProjectSummary {
    slug: string;
    title_id: string;
    title_en: string;
    category: string;
    status_id: string;
    status_en: string;
    tech_stack: string[];
    year: string;
}

export interface TerminalSnapshotData {
    profile: ProfileRecord | null;
    skillCategories: SkillCategoryRecord[];
    projects: WorkspaceProjectSummary[];
    certificates: Array<{
        id: number;
        title_id: string;
        title_en: string;
        issuer: string;
        issued_at: string | null;
        credential_id: string | null;
    }>;
    experiences: Array<{
        id: number;
        position_id: string;
        position_en: string;
        organization: string;
        start_date: string;
        end_date: string | null;
        is_current: boolean;
    }>;
    socialLinks: Array<{ platform: string; label: string; url: string }>;
}

export interface SharedSiteProps {
    settings?: Record<string, { id: string | null; en: string | null }>;
    socialLinks?: Array<{ id: number; platform: string; label: string; url: string; icon: string }>;
    devaDialogues?: Record<string, { context: string; id: string; en: string; state: string }>;
    translations?: Record<string, { id: string; en: string }>;
    workspaceProjects?: WorkspaceProjectSummary[];
    terminalSnapshot?: TerminalSnapshotData;
}

export interface SharedInertiaProps {
    locale: AppLocale;
    auth: {
        user: {
            id: number;
            name: string;
            email: string;
            is_admin: boolean;
        } | null;
    };
    flash: {
        success?: string | null;
        error?: string | null;
    };
    site: SharedSiteProps;
    [key: string]: unknown;
}

export function useLocale() {
    const { props } = usePage<SharedInertiaProps>();
    const locale: AppLocale = props.locale === 'en' ? 'en' : 'id';
    const dict: DictionarySchema = TRANSLATIONS[locale];

    useEffect(() => {
        document.documentElement.lang = locale;
        try {
            localStorage.setItem('halodaffa_locale', locale);
        } catch {
            // Storage unavailable; ignore cleanly.
        }
    }, [locale]);

    const switchLocale = useCallback(
        (next: AppLocale) => {
            if (next === locale) return;
            try {
                localStorage.setItem('halodaffa_locale', next);
            } catch {
                // Storage unavailable.
            }
            router.post(
                '/locale',
                { locale: next },
                { preserveScroll: true, preserveState: true }
            );
        },
        [locale]
    );

    const pick = useCallback(
        (idText?: string | null, enText?: string | null, fallback = ''): string => {
            if (locale === 'en') {
                return (enText && enText.trim()) || (idText && idText.trim()) || fallback;
            }
            return (idText && idText.trim()) || (enText && enText.trim()) || fallback;
        },
        [locale]
    );

    const dbText = useCallback(
        (key: string, fallback: string): string => {
            const entry = props.site?.translations?.[key];
            if (!entry) return fallback;
            return pick(entry.id, entry.en, fallback);
        },
        [pick, props.site?.translations]
    );

    return { locale, dict, switchLocale, pick, dbText, site: props.site, auth: props.auth, flash: props.flash };
}

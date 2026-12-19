import '@testing-library/jest-dom/vitest';
import React, { useState } from 'react';
import { vi } from 'vitest';

const mockRouter = {
    visit: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
};

let currentLocale: 'id' | 'en' = 'id';
let currentUrl = '/';

export function setMockInertiaContext(opts: { locale?: 'id' | 'en'; url?: string }) {
    if (opts.locale) currentLocale = opts.locale;
    if (opts.url) currentUrl = opts.url;
}

export function getMockRouter() {
    return mockRouter;
}

vi.mock('@inertiajs/react', () => ({
    Head: ({ title }: { title?: string }) => {
        if (title) document.title = title;
        return null;
    },
    Link: ({
        href,
        children,
        ...rest
    }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string; children?: React.ReactNode }) =>
        React.createElement('a', { href, ...rest }, children),
    router: mockRouter,
    usePage: () => ({
        url: currentUrl,
        props: {
            locale: currentLocale,
            auth: { user: null },
            flash: { success: null, error: null },
            site: {
                settings: {},
                socialLinks: [],
                devaDialogues: {},
                translations: {},
                workspaceProjects: [
                    {
                        slug: 'ranusa',
                        title_id: 'RANUSA',
                        title_en: 'RANUSA',
                        category: 'fullstack',
                        status_id: 'Aktif',
                        status_en: 'Active',
                        tech_stack: ['Laravel', 'PostgreSQL'],
                        year: '2026',
                    },
                    {
                        slug: 'kampung-trimulyo',
                        title_id: 'Kampung Trimulyo',
                        title_en: 'Kampung Trimulyo',
                        category: 'fullstack',
                        status_id: 'Aktif',
                        status_en: 'Active',
                        tech_stack: ['Laravel'],
                        year: '2025',
                    },
                ],
                terminalSnapshot: {
                    profile: null,
                    skillCategories: [],
                    projects: [],
                    certificates: [],
                    experiences: [],
                    socialLinks: [],
                },
            },
        },
    }),
    useForm: <T extends Record<string, unknown>>(initialValues: T) => {
        const [data, setDataState] = useState<T>(initialValues);
        const setData = (key: keyof T | ((prev: T) => T), value?: unknown) => {
            if (typeof key === 'function') {
                setDataState(key);
            } else {
                setDataState((prev) => ({ ...prev, [key]: value }));
            }
        };
        return {
            data,
            setData,
            post: mockRouter.post,
            put: mockRouter.put,
            delete: mockRouter.delete,
            processing: false,
            errors: {} as Record<string, string>,
            reset: () => setDataState(initialValues),
            recentlySuccessful: false,
        };
    },
}));

if (!window.matchMedia) {
    Object.defineProperty(window, 'matchMedia', {
        writable: true,
        value: (query: string) => ({
            matches: query.includes('prefers-reduced-motion'),
            media: query,
            onchange: null,
            addListener: () => {},
            removeListener: () => {},
            addEventListener: () => {},
            removeEventListener: () => {},
            dispatchEvent: () => false,
        }),
    });
}

if (!window.IntersectionObserver) {
    class MockIntersectionObserver {
        observe() {}
        unobserve() {}
        disconnect() {}
    }
    Object.defineProperty(window, 'IntersectionObserver', {
        writable: true,
        value: MockIntersectionObserver,
    });
}

if (!Element.prototype.scrollIntoView) {
    Element.prototype.scrollIntoView = () => {};
}

if (!HTMLCanvasElement.prototype.getContext) {
    HTMLCanvasElement.prototype.getContext = (() => null) as typeof HTMLCanvasElement.prototype.getContext;
}

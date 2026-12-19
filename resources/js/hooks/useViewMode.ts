import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type ViewMode = 'workspace' | 'clean';

const VIEW_MODE_KEY = 'halodaffa_view_mode';

function readStoredViewMode(): ViewMode {
    if (typeof window === 'undefined') return 'clean';
    try {
        const stored = localStorage.getItem(VIEW_MODE_KEY);
        if (stored === 'clean' || stored === 'workspace') {
            return stored;
        }
    } catch {
        // Storage unavailable.
    }
    return 'clean';
}

interface ViewModeContextValue {
    viewMode: ViewMode;
    setViewMode: (mode: ViewMode) => void;
    toggleViewMode: () => void;
}

const ViewModeContext = createContext<ViewModeContextValue>({
    viewMode: 'clean',
    setViewMode: () => {},
    toggleViewMode: () => {},
});

export function ViewModeProvider({ children }: { children: React.ReactNode }) {
    const [viewMode, setViewModeState] = useState<ViewMode>(readStoredViewMode);

    useEffect(() => {
        try {
            localStorage.setItem(VIEW_MODE_KEY, viewMode);
        } catch {
            // Storage unavailable.
        }
    }, [viewMode]);

    const setViewMode = useCallback((mode: ViewMode) => {
        setViewModeState(mode);
    }, []);

    const toggleViewMode = useCallback(() => {
        setViewModeState((prev) => (prev === 'workspace' ? 'clean' : 'workspace'));
    }, []);

    return React.createElement(
        ViewModeContext.Provider,
        { value: { viewMode, setViewMode, toggleViewMode } },
        children
    );
}

export function useViewMode() {
    return useContext(ViewModeContext);
}

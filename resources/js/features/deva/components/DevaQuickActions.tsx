import { useLocale } from '@/hooks/useLocale';
import { DEVA_QUICK_ACTIONS } from '../data/devaMessages';
import { DevaQuickAction, PortfolioDestination } from '../types/deva';

interface DevaQuickActionsProps {
    currentRouteKey: PortfolioDestination | 'projectDetail';
    onSelect: (action: DevaQuickAction) => void;
}

export function DevaQuickActions({ currentRouteKey, onSelect }: DevaQuickActionsProps) {
    const { locale } = useLocale();

    return (
        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Deva quick navigation">
            {DEVA_QUICK_ACTIONS.map((action) => {
                const isCurrent = action.destination === currentRouteKey;
                return (
                    <button
                        key={action.id}
                        type="button"
                        onClick={() => onSelect(action)}
                        className="min-h-8 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors"
                        style={{
                            backgroundColor: isCurrent ? 'var(--accent-muted)' : 'var(--bg-elevated)',
                            borderColor: isCurrent ? 'var(--accent)' : 'var(--border-subtle)',
                            color: isCurrent ? 'var(--accent-ink)' : 'var(--text-primary)',
                        }}
                    >
                        {locale === 'en' ? action.labelEn : action.labelId}
                    </button>
                );
            })}
        </div>
    );
}

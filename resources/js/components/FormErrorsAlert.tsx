export function FormErrorsAlert({ errors }: { errors: Record<string, string | undefined> }) {
    const entries = Object.entries(errors).filter(([, msg]) => Boolean(msg));
    if (entries.length === 0) return null;

    return (
        <div
            role="alert"
            className="rounded-lg border p-3.5 text-xs"
            style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--status-error)',
                color: 'var(--status-error)',
            }}
        >
            <ul className="list-disc space-y-1 pl-4">
                {entries.map(([key, msg]) => (
                    <li key={key}>{msg}</li>
                ))}
            </ul>
        </div>
    );
}

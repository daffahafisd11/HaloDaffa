import { AnimatePresence, motion } from 'framer-motion';
import { useEffect } from 'react';

interface ImageLightboxProps {
    src: string | null;
    alt: string;
    caption?: string;
    onClose: () => void;
}

export function ImageLightbox({ src, alt, caption, onClose }: ImageLightboxProps) {
    useEffect(() => {
        if (!src) return;
        const onKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [src, onClose]);

    return (
        <AnimatePresence>
            {src && (
                <motion.div
                    role="dialog"
                    aria-modal="true"
                    aria-label={caption || alt}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={onClose}
                    className="fixed inset-0 z-50 flex items-center justify-center bg-[#252821]/45 p-4 backdrop-blur-xs"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.94, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 8 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 26 }}
                        onClick={(e) => e.stopPropagation()}
                        className="w-full max-w-4xl overflow-hidden rounded-xl border"
                        style={{
                            backgroundColor: 'var(--bg-surface)',
                            borderColor: 'var(--border-strong)',
                            boxShadow: 'var(--shadow-panel)',
                        }}
                    >
                        <div
                            className="flex items-center justify-between gap-3 border-b px-4 py-3"
                            style={{ borderColor: 'var(--border-subtle)' }}
                        >
                            <p className="truncate text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                                {caption || alt}
                            </p>
                            <button
                                type="button"
                                onClick={onClose}
                                aria-label="Tutup pratinjau gambar"
                                className="min-h-10 shrink-0 rounded-lg border px-3 text-xs font-semibold"
                                style={{
                                    borderColor: 'var(--border-subtle)',
                                    color: 'var(--text-primary)',
                                }}
                            >
                                Tutup (Esc)
                            </button>
                        </div>
                        <div className="p-3 sm:p-5" style={{ backgroundColor: 'var(--bg-inset)' }}>
                            <img
                                src={src}
                                alt={alt}
                                className="mx-auto max-h-[72dvh] w-auto rounded-lg object-contain"
                            />
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

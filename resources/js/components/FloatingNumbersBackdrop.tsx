import type { CSSProperties } from 'react';
import { useReducedMotion } from 'framer-motion';

interface RainDropToken {
    id: number;
    text: string;
    left: string;
    staticTop: string;
    sizeClass: string;
    tailClass: string;
    color: string;
    peakOpacity: number;
    duration: number;
    delay: number;
    driftX: number;
    visibilityClass?: string;
}

/**
 * Scattered developer-code rain distributed across the full viewport width.
 * Opacity is carefully calibrated (0.11–0.16 in central reading lanes, 0.19–0.26 near outer margins)
 * and rendered behind main content (z-0) so typography, buttons, and cards remain completely legible.
 */
const RAIN_TOKENS: RainDropToken[] = [
    { id: 1, text: '01', left: '3%', staticTop: '14%', sizeClass: 'text-[11px] sm:text-xs', tailClass: 'h-7', color: 'var(--accent)', peakOpacity: 0.25, duration: 11.2, delay: -1.4, driftX: 8 },
    { id: 2, text: '200', left: '7.5%', staticTop: '62%', sizeClass: 'text-[10px] sm:text-[11px]', tailClass: 'h-5', color: 'var(--accent-amber)', peakOpacity: 0.21, duration: 14.8, delay: -7.9, driftX: 10, visibilityClass: 'hidden sm:flex' },
    { id: 3, text: '10', left: '12%', staticTop: '34%', sizeClass: 'text-[11px]', tailClass: 'h-6', color: 'var(--text-secondary)', peakOpacity: 0.19, duration: 13.0, delay: -10.2, driftX: 7 },
    { id: 4, text: '5432', left: '16.5%', staticTop: '78%', sizeClass: 'text-[10px]', tailClass: 'h-5', color: 'var(--accent)', peakOpacity: 0.15, duration: 16.4, delay: -4.1, driftX: 9, visibilityClass: 'hidden md:flex' },
    { id: 5, text: '0', left: '21%', staticTop: '22%', sizeClass: 'text-[11px]', tailClass: 'h-6', color: 'var(--accent-amber)', peakOpacity: 0.15, duration: 12.4, delay: -5.8, driftX: 6 },
    { id: 6, text: '0x1F', left: '25.5%', staticTop: '48%', sizeClass: 'text-[10px]', tailClass: 'h-5', color: 'var(--text-secondary)', peakOpacity: 0.12, duration: 17.2, delay: -13.1, driftX: 11, visibilityClass: 'hidden lg:flex' },
    { id: 7, text: '8080', left: '30%', staticTop: '70%', sizeClass: 'text-[10px] sm:text-[11px]', tailClass: 'h-6', color: 'var(--accent)', peakOpacity: 0.14, duration: 14.0, delay: -2.6, driftX: 8, visibilityClass: 'hidden sm:flex' },
    { id: 8, text: '101', left: '34.5%', staticTop: '18%', sizeClass: 'text-[10px]', tailClass: 'h-5', color: 'var(--accent-amber)', peakOpacity: 0.13, duration: 15.6, delay: -9.4, driftX: 7 },
    { id: 9, text: '64', left: '39%', staticTop: '54%', sizeClass: 'text-[10px]', tailClass: 'h-4', color: 'var(--text-secondary)', peakOpacity: 0.11, duration: 18.0, delay: -14.8, driftX: 9, visibilityClass: 'hidden md:flex' },
    { id: 10, text: '=>', left: '43.5%', staticTop: '30%', sizeClass: 'text-[10px] sm:text-[11px]', tailClass: 'h-5', color: 'var(--accent)', peakOpacity: 0.13, duration: 13.6, delay: -6.2, driftX: 6 },
    { id: 11, text: '00', left: '48%', staticTop: '82%', sizeClass: 'text-[10px]', tailClass: 'h-5', color: 'var(--accent-amber)', peakOpacity: 0.12, duration: 16.0, delay: -11.7, driftX: 8, visibilityClass: 'hidden lg:flex' },
    { id: 12, text: '404', left: '52.5%', staticTop: '40%', sizeClass: 'text-[10px]', tailClass: 'h-4', color: 'var(--text-secondary)', peakOpacity: 0.12, duration: 17.6, delay: -3.3, driftX: 9, visibilityClass: 'hidden sm:flex' },
    { id: 13, text: '1', left: '57%', staticTop: '16%', sizeClass: 'text-[11px]', tailClass: 'h-6', color: 'var(--accent)', peakOpacity: 0.14, duration: 12.8, delay: -8.5, driftX: 7 },
    { id: 14, text: '3000', left: '61.5%', staticTop: '66%', sizeClass: 'text-[10px]', tailClass: 'h-5', color: 'var(--accent-amber)', peakOpacity: 0.12, duration: 16.8, delay: -15.2, driftX: 10, visibilityClass: 'hidden md:flex' },
    { id: 15, text: '{}', left: '66%', staticTop: '28%', sizeClass: 'text-[10px]', tailClass: 'h-4', color: 'var(--text-secondary)', peakOpacity: 0.13, duration: 14.4, delay: -5.1, driftX: 6, visibilityClass: 'hidden lg:flex' },
    { id: 16, text: '99', left: '70.5%', staticTop: '74%', sizeClass: 'text-[10px] sm:text-[11px]', tailClass: 'h-6', color: 'var(--accent)', peakOpacity: 0.14, duration: 13.4, delay: -12.4, driftX: 8 },
    { id: 17, text: '16', left: '75%', staticTop: '44%', sizeClass: 'text-[10px]', tailClass: 'h-5', color: 'var(--accent-amber)', peakOpacity: 0.15, duration: 15.2, delay: -1.9, driftX: 9, visibilityClass: 'hidden sm:flex' },
    { id: 18, text: '0xFF', left: '79.5%', staticTop: '20%', sizeClass: 'text-[10px]', tailClass: 'h-5', color: 'var(--text-secondary)', peakOpacity: 0.16, duration: 16.2, delay: -10.6, driftX: 7, visibilityClass: 'hidden md:flex' },
    { id: 19, text: '42', left: '84%', staticTop: '58%', sizeClass: 'text-[11px]', tailClass: 'h-6', color: 'var(--accent)', peakOpacity: 0.18, duration: 12.0, delay: -6.9, driftX: 8 },
    { id: 20, text: '127', left: '88%', staticTop: '36%', sizeClass: 'text-[10px] sm:text-[11px]', tailClass: 'h-6', color: 'var(--accent-amber)', peakOpacity: 0.21, duration: 13.8, delay: -13.9, driftX: 10, visibilityClass: 'hidden sm:flex' },
    { id: 21, text: '24', left: '92%', staticTop: '80%', sizeClass: 'text-[11px] sm:text-xs', tailClass: 'h-7', color: 'var(--text-secondary)', peakOpacity: 0.23, duration: 11.6, delay: -4.4, driftX: 7 },
    { id: 22, text: '11', left: '95.8%', staticTop: '26%', sizeClass: 'text-[11px] sm:text-xs', tailClass: 'h-8', color: 'var(--accent)', peakOpacity: 0.25, duration: 10.6, delay: -8.1, driftX: 8 },
    { id: 23, text: '755', left: '5%', staticTop: '46%', sizeClass: 'text-[10px]', tailClass: 'h-6', color: 'var(--text-secondary)', peakOpacity: 0.21, duration: 15.8, delay: -11.1, driftX: 7, visibilityClass: 'hidden xl:flex' },
    { id: 24, text: '204', left: '93.5%', staticTop: '52%', sizeClass: 'text-[10px]', tailClass: 'h-6', color: 'var(--accent-amber)', peakOpacity: 0.22, duration: 14.6, delay: -2.2, driftX: 9, visibilityClass: 'hidden xl:flex' },
];

/**
 * Scattered developer-number digital rain rendered behind all public non-workspace pages.
 * Strictly pointer-events-none at z-0 so foreground typography, cards, and interactive controls remain unobstructed.
 */
export function FloatingNumbersBackdrop() {
    const prefersReduced = useReducedMotion();

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 bottom-0 top-16 z-0 select-none overflow-hidden"
        >
            {RAIN_TOKENS.map((token) => {
                const tokenStyle: CSSProperties & {
                    '--fall-opacity'?: number;
                    '--fall-drift'?: string;
                } = prefersReduced
                    ? {
                          left: token.left,
                          top: token.staticTop,
                          color: token.color,
                          opacity: token.peakOpacity * 0.75,
                      }
                    : {
                          left: token.left,
                          color: token.color,
                          animationDuration: `${token.duration}s`,
                          animationDelay: `${token.delay}s`,
                          '--fall-opacity': token.peakOpacity,
                          '--fall-drift': `${token.driftX}px`,
                      };

                return (
                    <span
                        key={token.id}
                        className={`absolute flex-col items-center font-mono font-medium leading-none tracking-tight ${
                            prefersReduced ? '' : 'floating-number-token'
                        } ${token.sizeClass} ${token.visibilityClass ?? 'flex'}`}
                        style={tokenStyle}
                    >
                        {!prefersReduced && (
                            <span
                                className={`mb-0.5 w-px rounded-full opacity-55 ${token.tailClass}`}
                                style={{
                                    background: 'linear-gradient(to bottom, transparent, currentColor)',
                                }}
                            />
                        )}
                        <span>{token.text}</span>
                    </span>
                );
            })}
        </div>
    );
}

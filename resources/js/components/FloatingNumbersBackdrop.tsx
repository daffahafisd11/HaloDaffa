import type { CSSProperties } from 'react';
import { useReducedMotion } from 'framer-motion';

interface FloatingToken {
    id: number;
    text: string;
    left?: string;
    right?: string;
    staticTop: string;
    sizeClass: string;
    color: string;
    peakOpacity: number;
    duration: number;
    delay: number;
    driftX: number;
    visibilityClass?: string;
}

/**
 * Positioned strictly along left and right outer page gutters so falling numbers
 * frame every non-workspace page without ever crossing behind body text or UI content.
 */
const FALLING_TOKENS: FloatingToken[] = [
    // Left outer lane
    { id: 1, text: '01', left: '1.2%', staticTop: '16%', sizeClass: 'text-[10px] sm:text-xs', color: 'var(--accent)', peakOpacity: 0.28, duration: 12, delay: -1.6, driftX: 4 },
    { id: 2, text: '200', left: '2.6%', staticTop: '42%', sizeClass: 'text-[10px] sm:text-[11px]', color: 'var(--accent-amber)', peakOpacity: 0.25, duration: 15, delay: -7.4, driftX: -4, visibilityClass: 'hidden sm:inline-block' },
    { id: 3, text: '10', left: '1.5%', staticTop: '68%', sizeClass: 'text-[10px] sm:text-xs', color: 'var(--text-secondary)', peakOpacity: 0.24, duration: 13.5, delay: -10.8, driftX: 5 },
    { id: 4, text: '5432', left: '3.8%', staticTop: '28%', sizeClass: 'text-[11px]', color: 'var(--accent)', peakOpacity: 0.24, duration: 16, delay: -4.2, driftX: -4, visibilityClass: 'hidden xl:inline-block' },
    { id: 5, text: '0', left: '2.0%', staticTop: '84%', sizeClass: 'text-[10px] sm:text-xs', color: 'var(--accent-amber)', peakOpacity: 0.27, duration: 11.5, delay: -5.9, driftX: 4 },
    { id: 6, text: '0x1F', left: '4.8%', staticTop: '58%', sizeClass: 'text-[11px]', color: 'var(--text-secondary)', peakOpacity: 0.22, duration: 14.5, delay: -9.1, driftX: -3, visibilityClass: 'hidden 2xl:inline-block' },
    { id: 7, text: '101', left: '1.4%', staticTop: '50%', sizeClass: 'text-[10px] sm:text-[11px]', color: 'var(--accent)', peakOpacity: 0.25, duration: 17, delay: -13.2, driftX: 3, visibilityClass: 'hidden md:inline-block' },
    { id: 8, text: '64', left: '3.2%', staticTop: '76%', sizeClass: 'text-[11px]', color: 'var(--accent-amber)', peakOpacity: 0.24, duration: 13, delay: -2.8, driftX: -4, visibilityClass: 'hidden lg:inline-block' },

    // Right outer lane
    { id: 9, text: '8080', right: '3.6%', staticTop: '22%', sizeClass: 'text-[11px]', color: 'var(--accent)', peakOpacity: 0.24, duration: 14.8, delay: -3.5, driftX: -4, visibilityClass: 'hidden xl:inline-block' },
    { id: 10, text: '1', right: '1.4%', staticTop: '14%', sizeClass: 'text-[10px] sm:text-xs', color: 'var(--accent-amber)', peakOpacity: 0.28, duration: 11.8, delay: -6.4, driftX: -4 },
    { id: 11, text: '404', right: '2.6%', staticTop: '48%', sizeClass: 'text-[10px] sm:text-[11px]', color: 'var(--text-secondary)', peakOpacity: 0.24, duration: 15.5, delay: -11.2, driftX: 4, visibilityClass: 'hidden sm:inline-block' },
    { id: 12, text: '00', right: '1.2%', staticTop: '66%', sizeClass: 'text-[10px] sm:text-xs', color: 'var(--accent)', peakOpacity: 0.27, duration: 12.6, delay: -1.9, driftX: -5 },
    { id: 13, text: '99', right: '4.6%', staticTop: '78%', sizeClass: 'text-[11px]', color: 'var(--accent-amber)', peakOpacity: 0.22, duration: 16.5, delay: -8.7, driftX: 3, visibilityClass: 'hidden 2xl:inline-block' },
    { id: 14, text: '42', right: '2.1%', staticTop: '34%', sizeClass: 'text-[10px] sm:text-[11px]', color: 'var(--accent)', peakOpacity: 0.25, duration: 13.8, delay: -9.6, driftX: -4, visibilityClass: 'hidden md:inline-block' },
    { id: 15, text: '24', right: '1.8%', staticTop: '86%', sizeClass: 'text-[10px] sm:text-xs', color: 'var(--accent-amber)', peakOpacity: 0.26, duration: 12.2, delay: -4.9, driftX: -3 },
    { id: 16, text: '16', right: '3.0%', staticTop: '60%', sizeClass: 'text-[11px]', color: 'var(--text-secondary)', peakOpacity: 0.23, duration: 14.2, delay: -12.4, driftX: 4, visibilityClass: 'hidden lg:inline-block' },
];

/**
 * Ambient falling developer numbers rendered strictly along the outer margins
 * of public non-workspace pages so text and UI content remain completely unobstructed.
 */
export function FloatingNumbersBackdrop() {
    const prefersReduced = useReducedMotion();

    return (
        <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-x-0 bottom-0 top-16 z-[1] select-none overflow-hidden"
            style={{
                WebkitMaskImage:
                    'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 5%, rgba(0,0,0,0) 11%, rgba(0,0,0,0) 89%, rgba(0,0,0,0.9) 95%, rgba(0,0,0,1) 100%)',
                maskImage:
                    'linear-gradient(to right, rgba(0,0,0,1) 0%, rgba(0,0,0,0.9) 5%, rgba(0,0,0,0) 11%, rgba(0,0,0,0) 89%, rgba(0,0,0,0.9) 95%, rgba(0,0,0,1) 100%)',
            }}
        >
            {FALLING_TOKENS.map((token) => {
                const tokenStyle: CSSProperties & {
                    '--fall-opacity'?: number;
                    '--fall-drift'?: string;
                } = prefersReduced
                    ? {
                          left: token.left,
                          right: token.right,
                          top: token.staticTop,
                          color: token.color,
                          opacity: token.peakOpacity * 0.6,
                      }
                    : {
                          left: token.left,
                          right: token.right,
                          color: token.color,
                          animationDuration: `${token.duration}s`,
                          animationDelay: `${token.delay}s`,
                          '--fall-opacity': token.peakOpacity,
                          '--fall-drift': `${token.driftX}px`,
                      };

                return (
                    <span
                        key={token.id}
                        className={`absolute font-mono font-medium tracking-tight ${
                            prefersReduced ? '' : 'floating-number-token'
                        } ${token.sizeClass} ${token.visibilityClass ?? 'inline-block'}`}
                        style={tokenStyle}
                    >
                        {token.text}
                    </span>
                );
            })}
        </div>
    );
}

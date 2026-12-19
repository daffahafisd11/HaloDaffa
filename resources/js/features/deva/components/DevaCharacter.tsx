import { useId } from 'react';
import { DevaState } from '../types/deva';

interface DevaCharacterProps {
    state: DevaState;
    size?: 'xs' | 'sm' | 'md' | 'lg';
    className?: string;
}

const SIZE_PX: Record<NonNullable<DevaCharacterProps['size']>, number> = {
    xs: 28,
    sm: 44,
    md: 64,
    lg: 88,
};

function getLedColor(state: DevaState): string {
    switch (state) {
        case 'thinking':
            return '#B18A64';
        case 'guiding':
        case 'navigation':
            return '#68765B';
        case 'success':
            return '#587B60';
        case 'error':
            return '#B85F59';
        case 'hidden':
            return '#92958D';
        default:
            return '#68765B';
    }
}

export function DevaCharacter({ state, size = 'md', className = '' }: DevaCharacterProps) {
    const uid = useId().replace(/:/g, '');
    const shellGradId = `devaShellGrad-${uid}`;
    const rimGradId = `devaRimGrad-${uid}`;
    const px = SIZE_PX[size];
    const led = getLedColor(state);

    const wrapperAnim =
        state === 'idle'
            ? 'deva-anim-idle'
            : state === 'greeting'
              ? 'deva-anim-greeting'
              : '';

    const eyeOffsetX = state === 'navigation' || state === 'guiding' ? 3 : 0;

    return (
        <div
            className={`inline-flex select-none items-center justify-center ${wrapperAnim} ${className}`}
            style={{ width: px, height: px }}
            aria-hidden="true"
        >
            <svg width={px} height={px} viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <linearGradient id={shellGradId} x1="14" y1="14" x2="66" y2="68" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#FFFFFF" />
                        <stop offset="55%" stopColor="#EFEEE8" />
                        <stop offset="100%" stopColor="#E4E2D9" />
                    </linearGradient>
                    <linearGradient id={rimGradId} x1="16" y1="16" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor="#C8C5B9" />
                        <stop offset="100%" stopColor="#92958D" />
                    </linearGradient>
                </defs>

                {/* Soft ground shadow */}
                <ellipse cx="40" cy="73" rx="18" ry="3.2" fill="#252821" fillOpacity="0.14" />

                {/* Top directional sensor fin + LED */}
                <path
                    d="M36 16L38 9H42L44 16"
                    fill="#EFEEE8"
                    stroke="#C8C5B9"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                />
                <circle cx="40" cy="8.5" r="3.2" fill={led} />
                <circle cx="40" cy="8.5" r="1.1" fill="#FFFFFF" fillOpacity="0.9" />

                {/* Side ceramic acoustic pods */}
                <rect x="8" y="31" width="6" height="18" rx="2.5" fill="#EFEEE8" stroke="#C8C5B9" strokeWidth="1.2" />
                <rect x="66" y="31" width="6" height="18" rx="2.5" fill="#EFEEE8" stroke="#C8C5B9" strokeWidth="1.2" />
                <rect x="9.5" y="36" width="2.5" height="8" rx="1" fill={led} fillOpacity="0.85" />
                <rect x="68" y="36" width="2.5" height="8" rx="1" fill={led} fillOpacity="0.85" />

                {/* Chamfered light industrial ceramic chassis */}
                <path
                    d="M21 17H59L66 24V54L59 61H21L14 54V24L21 17Z"
                    fill={`url(#${shellGradId})`}
                    stroke={`url(#${rimGradId})`}
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                />

                <path d="M22 21H58" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />

                {/* Lower hover base */}
                <path
                    d="M28 61H52L48 66H32L28 61Z"
                    fill="#EFEEE8"
                    stroke="#C8C5B9"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                />
                <rect x="34" y="66.5" width="12" height="2" rx="1" fill={led} fillOpacity="0.9" />

                {/* Charcoal digital visor */}
                <rect
                    x="20"
                    y="26"
                    width="40"
                    height="27"
                    rx="6"
                    fill="#252821"
                    stroke="#3C4036"
                    strokeWidth="1.4"
                />

                {state === 'thinking' && (
                    <g>
                        <rect x="27" y="35" width="26" height="3" rx="1.5" fill="#3C4036" />
                        <rect className="deva-anim-scan" x="35" y="34.5" width="10" height="4" rx="2" fill="#D6B18C" />
                        <circle cx="33" cy="45" r="1.4" fill="#D6B18C" fillOpacity="0.7" />
                        <circle cx="40" cy="45" r="1.4" fill="#D6B18C" fillOpacity="0.95" />
                        <circle cx="47" cy="45" r="1.4" fill="#D6B18C" fillOpacity="0.7" />
                    </g>
                )}

                {state === 'speaking' && (
                    <g>
                        <rect x="28" y="32" width="6.5" height="6.5" rx="2" fill="#C4D1B8" />
                        <rect x="45.5" y="32" width="6.5" height="6.5" rx="2" fill="#C4D1B8" />
                        <rect className="deva-anim-speak-bar" x="31" y="43" width="2.5" height="6" rx="1.2" fill="#C4D1B8" />
                        <rect
                            className="deva-anim-speak-bar"
                            style={{ animationDelay: '0.1s' }}
                            x="35.5"
                            y="41.5"
                            width="2.5"
                            height="8"
                            rx="1.2"
                            fill="#C4D1B8"
                        />
                        <rect
                            className="deva-anim-speak-bar"
                            style={{ animationDelay: '0.2s' }}
                            x="40"
                            y="42.5"
                            width="2.5"
                            height="7"
                            rx="1.2"
                            fill="#C4D1B8"
                        />
                        <rect
                            className="deva-anim-speak-bar"
                            style={{ animationDelay: '0.08s' }}
                            x="44.5"
                            y="41.5"
                            width="2.5"
                            height="8"
                            rx="1.2"
                            fill="#C4D1B8"
                        />
                    </g>
                )}

                {state === 'success' && (
                    <g>
                        <path d="M27 38C28.5 34 33.5 34 35 38" stroke="#98BC9F" strokeWidth="2.8" strokeLinecap="round" />
                        <path d="M45 38C46.5 34 51.5 34 53 38" stroke="#98BC9F" strokeWidth="2.8" strokeLinecap="round" />
                        <path d="M35 44C37.5 47 42.5 47 45 44" stroke="#98BC9F" strokeWidth="2.2" strokeLinecap="round" />
                    </g>
                )}

                {state === 'error' && (
                    <g>
                        <path d="M28 33L34 39M34 33L28 39" stroke="#E08B85" strokeWidth="2.4" strokeLinecap="round" />
                        <rect x="46" y="33.5" width="6" height="5" rx="2" fill="#E08B85" />
                        <path d="M35 46H45" stroke="#E08B85" strokeWidth="2" strokeLinecap="round" />
                    </g>
                )}

                {(state === 'navigation' || state === 'guiding') && (
                    <g transform={`translate(${eyeOffsetX}, 0)`}>
                        <rect x="27" y="33" width="6" height="8" rx="2.5" fill="#C4D1B8" />
                        <rect x="42" y="33" width="6" height="8" rx="2.5" fill="#C4D1B8" />
                        <path
                            d="M50 43L54 46L50 49"
                            stroke="#D6B18C"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <path d="M33 46H53" stroke="#D6B18C" strokeWidth="1.6" strokeLinecap="round" strokeOpacity="0.7" />
                    </g>
                )}

                {(state === 'idle' || state === 'greeting' || state === 'hidden') && (
                    <g>
                        <g className={state === 'idle' ? 'deva-eye-blink' : ''}>
                            <rect
                                x="27.5"
                                y={state === 'greeting' ? '31.5' : '33'}
                                width="6.5"
                                height={state === 'greeting' ? '9' : '7.5'}
                                rx="2.6"
                                fill="#C4D1B8"
                            />
                            <rect
                                x="46"
                                y={state === 'greeting' ? '31.5' : '33'}
                                width="6.5"
                                height={state === 'greeting' ? '9' : '7.5'}
                                rx="2.6"
                                fill="#C4D1B8"
                            />
                            <rect x="29" y="34" width="2" height="2" rx="0.8" fill="#FAF9F6" fillOpacity="0.9" />
                            <rect x="47.5" y="34" width="2" height="2" rx="0.8" fill="#FAF9F6" fillOpacity="0.9" />
                        </g>
                        {state === 'greeting' ? (
                            <path
                                d="M35 45C37.5 47.5 42.5 47.5 45 45"
                                stroke="#C4D1B8"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                            />
                        ) : (
                            <rect x="36" y="45.5" width="8" height="2" rx="1" fill="#C4D1B8" fillOpacity="0.75" />
                        )}
                    </g>
                )}
            </svg>
        </div>
    );
}

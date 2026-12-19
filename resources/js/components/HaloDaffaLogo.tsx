interface HaloDaffaLogoProps {
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

const SIZE_MAP = {
    sm: 28,
    md: 36,
    lg: 44,
};

/**
 * Custom monogram logo featuring Daffa Hafisd Prabowo's initials (DHP)
 * crafted for HaloDaffa's Soft Light developer identity.
 */
export function HaloDaffaLogo({ size = 'md', className = '' }: HaloDaffaLogoProps) {
    const px = SIZE_MAP[size];

    return (
        <svg
            width={px}
            height={px}
            viewBox="0 0 40 40"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className={`shrink-0 ${className}`}
        >
            {/* Architectural rounded container */}
            <rect x="1" y="1" width="38" height="38" rx="10" fill="#252821" />
            <rect
                x="1.75"
                y="1.75"
                width="36.5"
                height="36.5"
                rx="9.25"
                stroke="#68765B"
                strokeOpacity="0.55"
                strokeWidth="1.5"
            />

            {/* Subtle warm amber status dot */}
            <circle cx="32.5" cy="8.25" r="1.6" fill="#B18A64" />

            {/* Letter D */}
            <path
                d="M7 12.5H10.8C13.6 12.5 15 15 15 20C15 25 13.6 27.5 10.8 27.5H7V12.5Z"
                stroke="#F6F5F1"
                strokeWidth="2.1"
                strokeLinejoin="round"
            />

            {/* Letter H */}
            <path
                d="M18 12.5V27.5M23.5 12.5V27.5M18 20H23.5"
                stroke="#F6F5F1"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
            />

            {/* Letter P (accented subtly on the loop) */}
            <path
                d="M26.5 27.5V12.5H30.5C32.7 12.5 33.8 14 33.8 16.2C33.8 18.4 32.7 19.8 30.5 19.8H26.5"
                stroke="#F6F5F1"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
            />

            {/* Signature olive underline baseline */}
            <rect x="7" y="31" width="26.8" height="2" rx="1" fill="#68765B" />
        </svg>
    );
}

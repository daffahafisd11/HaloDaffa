import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import React, { useEffect, useMemo, useState } from 'react';

interface BioCodeCardProps {
    ownerName: string;
    brandName: string;
    location: string;
    role: string;
    focusItems: string[];
    learningItems: string[];
}

interface CodeLine {
    tokens: { text: string; color: string; italic?: boolean }[];
}

export function HeroBioCodeCard({
    ownerName,
    brandName,
    location,
    role,
    focusItems,
    learningItems,
}: BioCodeCardProps) {
    const prefersReduced = useReducedMotion();
    const [activeLine, setActiveLine] = useState(1);

    const pointerX = useMotionValue(0);
    const pointerY = useMotionValue(0);
    const smoothX = useSpring(pointerX, { stiffness: 120, damping: 20 });
    const smoothY = useSpring(pointerY, { stiffness: 120, damping: 20 });
    const rotateY = useTransform(smoothX, [-160, 160], [-6, 6]);
    const rotateX = useTransform(smoothY, [-140, 140], [6, -6]);

    const codeLines = useMemo<CodeLine[]>(() => {
        const focusList = focusItems.length > 0 ? focusItems : ['Laravel Backend', 'PostgreSQL', 'Full-Stack Web'];
        const learnList = learningItems.length > 0 ? learningItems.slice(0, 3) : ['System Architecture', 'PostgreSQL Tuning'];

        return [
            {
                tokens: [{ text: `// ${brandName} — developer profile`, color: 'var(--syn-comment)', italic: true }],
            },
            {
                tokens: [
                    { text: 'export const ', color: 'var(--syn-keyword)' },
                    { text: 'developerBio', color: 'var(--syn-function)' },
                    { text: ' = {', color: 'var(--syn-punct)' },
                ],
            },
            {
                tokens: [
                    { text: '  name', color: 'var(--syn-property)' },
                    { text: ': ', color: 'var(--syn-punct)' },
                    { text: `"${ownerName}"`, color: 'var(--syn-string)' },
                    { text: ',', color: 'var(--syn-punct)' },
                ],
            },
            {
                tokens: [
                    { text: '  brand', color: 'var(--syn-property)' },
                    { text: ': ', color: 'var(--syn-punct)' },
                    { text: `"${brandName}"`, color: 'var(--syn-string)' },
                    { text: ',', color: 'var(--syn-punct)' },
                ],
            },
            {
                tokens: [
                    { text: '  role', color: 'var(--syn-property)' },
                    { text: ': ', color: 'var(--syn-punct)' },
                    { text: `"${role}"`, color: 'var(--syn-string)' },
                    { text: ',', color: 'var(--syn-punct)' },
                ],
            },
            {
                tokens: [
                    { text: '  location', color: 'var(--syn-property)' },
                    { text: ': ', color: 'var(--syn-punct)' },
                    { text: `"${location}"`, color: 'var(--syn-string)' },
                    { text: ',', color: 'var(--syn-punct)' },
                ],
            },
            {
                tokens: [
                    { text: '  focus', color: 'var(--syn-property)' },
                    { text: ': [', color: 'var(--syn-punct)' },
                ],
            },
            ...focusList.map((item, idx) => ({
                tokens: [
                    { text: '    ', color: 'var(--syn-punct)' },
                    { text: `"${item}"`, color: 'var(--syn-string)' },
                    { text: idx < focusList.length - 1 ? ',' : '', color: 'var(--syn-punct)' },
                ],
            })),
            {
                tokens: [{ text: '  ],', color: 'var(--syn-punct)' }],
            },
            {
                tokens: [
                    { text: '  learning', color: 'var(--syn-property)' },
                    { text: ': [', color: 'var(--syn-punct)' },
                    ...learnList.flatMap((item, idx) => [
                        { text: `"${item}"`, color: 'var(--syn-string)' },
                        ...(idx < learnList.length - 1 ? [{ text: ', ', color: 'var(--syn-punct)' }] : []),
                    ]),
                    { text: '],', color: 'var(--syn-punct)' },
                ],
            },
            {
                tokens: [
                    { text: '  availableForWork', color: 'var(--syn-property)' },
                    { text: ': ', color: 'var(--syn-punct)' },
                    { text: 'true', color: 'var(--syn-number)' },
                ],
            },
            {
                tokens: [{ text: '};', color: 'var(--syn-punct)' }],
            },
        ];
    }, [brandName, focusItems, learningItems, location, ownerName, role]);

    useEffect(() => {
        if (prefersReduced) return;
        const timer = window.setInterval(() => {
            setActiveLine((prev) => (prev + 1) % codeLines.length);
        }, 1450);
        return () => window.clearInterval(timer);
    }, [codeLines.length, prefersReduced]);

    const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (prefersReduced || (typeof window !== 'undefined' && window.innerWidth < 1024)) return;
        const rect = e.currentTarget.getBoundingClientRect();
        pointerX.set(e.clientX - (rect.left + rect.width / 2));
        pointerY.set(e.clientY - (rect.top + rect.height / 2));
    };

    const handlePointerLeave = () => {
        pointerX.set(0);
        pointerY.set(0);
    };

    return (
        <motion.div
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }}
            animate={
                prefersReduced
                    ? { opacity: 1 }
                    : { opacity: 1, y: [0, -5, 0], scale: 1 }
            }
            transition={{
                opacity: { duration: 0.55, delay: 0.2 },
                scale: { duration: 0.55, delay: 0.2 },
                y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
            }}
            style={
                prefersReduced
                    ? undefined
                    : { rotateX, rotateY, transformPerspective: 900 }
            }
            className="w-full max-w-xl"
        >
            <div
                className="overflow-hidden rounded-xl border"
                style={{
                    backgroundColor: 'var(--code-bg)',
                    borderColor: 'var(--code-border)',
                    boxShadow: '0 20px 44px -16px rgba(20, 24, 31, 0.42), 0 4px 12px rgba(20, 24, 31, 0.16)',
                }}
            >
                {/* Code Card Header */}
                <div
                    className="flex items-center justify-between border-b px-4 py-2.5"
                    style={{
                        backgroundColor: 'var(--code-header)',
                        borderColor: 'var(--code-border)',
                    }}
                >
                    <div className="flex items-center gap-2 font-mono text-[11px]">
                        <span className="inline-flex items-center gap-1.5" aria-hidden="true">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#E06C75]/85" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#E5C07B]/85" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[#98C379]/85" />
                        </span>
                        <span className="ml-1 font-semibold" style={{ color: 'var(--code-text)' }}>
                            daffa.profile.ts
                        </span>
                    </div>
                    <span
                        className="rounded border px-2 py-0.5 font-mono text-[10px] font-semibold"
                        style={{
                            backgroundColor: 'var(--code-bg)',
                            borderColor: 'var(--code-border)',
                            color: 'var(--code-accent)',
                        }}
                    >
                        TypeScript
                    </span>
                </div>

                {/* Animated Live Bio Lines */}
                <div
                    className="overflow-x-auto px-3 py-4 font-mono text-[11px] leading-[1.65] sm:px-4 sm:text-xs"
                    style={{ backgroundColor: 'var(--code-bg)' }}
                >
                    {codeLines.map((line, idx) => {
                        const isActive = !prefersReduced && idx === activeLine;
                        return (
                            <motion.div
                                key={idx}
                                initial={prefersReduced ? { opacity: 1 } : { opacity: 0, x: -6 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.25, delay: prefersReduced ? 0 : 0.15 + idx * 0.04 }}
                                className="flex items-center rounded px-2 py-0.5 transition-colors duration-300"
                                style={{
                                    backgroundColor: isActive ? 'var(--code-active)' : 'transparent',
                                }}
                            >
                                <span
                                    className="mr-3.5 inline-block w-5 shrink-0 select-none text-right text-[10px]"
                                    style={{ color: isActive ? 'var(--code-accent)' : 'var(--code-muted)' }}
                                    aria-hidden="true"
                                >
                                    {idx + 1}
                                </span>
                                <span className="whitespace-pre">
                                    {line.tokens.map((tok, tIdx) => (
                                        <span
                                            key={tIdx}
                                            className={tok.italic ? 'italic' : 'font-medium'}
                                            style={{ color: tok.color }}
                                        >
                                            {tok.text}
                                        </span>
                                    ))}
                                    {idx === codeLines.length - 1 && (
                                        <span
                                            aria-hidden="true"
                                            className="code-cursor-blink ml-1 inline-block h-3.5 w-1.5 align-middle"
                                            style={{ backgroundColor: 'var(--code-accent)' }}
                                        />
                                    )}
                                </span>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </motion.div>
    );
}

export function LayeredWavesBackdrop() {
    const prefersReduced = useReducedMotion();

    return (
        <div
            className="pointer-events-none absolute inset-x-0 -bottom-px h-28 overflow-hidden sm:h-36 lg:h-40"
            aria-hidden="true"
        >
            {/* Wave 1: Back translucent sage-olive crest (continuous seamless loop, moves left) */}
            <motion.div
                className="absolute bottom-0 left-0 flex h-full w-[200%] will-change-transform"
                animate={
                    prefersReduced
                        ? undefined
                        : { x: ['0%', '-50%'], y: [0, -3, 0] }
                }
                transition={{
                    x: { duration: 24, repeat: Infinity, ease: 'linear' },
                    y: { duration: 7, repeat: Infinity, ease: 'easeInOut' },
                }}
            >
                {[0, 1].map((copyIdx) => (
                    <svg
                        key={copyIdx}
                        viewBox="0 0 1440 200"
                        preserveAspectRatio="none"
                        className="block h-full w-1/2 shrink-0"
                    >
                        <path
                            d="M0,74 C240,14 480,134 720,74 C960,14 1200,134 1440,74 L1440,200 L0,200 Z"
                            fill="#9AB089"
                            fillOpacity="0.30"
                        />
                    </svg>
                ))}
            </motion.div>

            {/* Wave 2: Mid-back warm sunlit champagne / sand wave (continuous reverse flow without left gap) */}
            <motion.div
                className="absolute bottom-0 left-0 flex h-[86%] w-[200%] will-change-transform"
                animate={
                    prefersReduced
                        ? undefined
                        : { x: ['-50%', '0%'], y: [0, 4, 0] }
                }
                transition={{
                    x: { duration: 19, repeat: Infinity, ease: 'linear' },
                    y: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
                }}
            >
                {[0, 1].map((copyIdx) => (
                    <svg
                        key={copyIdx}
                        viewBox="0 0 1440 200"
                        preserveAspectRatio="none"
                        className="block h-full w-1/2 shrink-0"
                    >
                        <path
                            d="M0,92 C240,148 480,36 720,92 C960,148 1200,36 1440,92 L1440,200 L0,200 Z"
                            fill="#DFBA90"
                            fillOpacity="0.36"
                        />
                    </svg>
                ))}
            </motion.div>

            {/* Wave 3: Bright morning mist-sage ribbon with delicate C1-smooth crest highlight */}
            <motion.div
                className="absolute bottom-0 left-0 flex h-[70%] w-[200%] will-change-transform"
                animate={
                    prefersReduced
                        ? undefined
                        : { x: ['0%', '-50%'], y: [-2, 3, -2] }
                }
                transition={{
                    x: { duration: 14, repeat: Infinity, ease: 'linear' },
                    y: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
                }}
            >
                {[0, 1].map((copyIdx) => (
                    <svg
                        key={copyIdx}
                        viewBox="0 0 1440 200"
                        preserveAspectRatio="none"
                        className="block h-full w-1/2 shrink-0"
                    >
                        <path
                            d="M0,104 C240,48 480,160 720,104 C960,48 1200,160 1440,104 L1440,200 L0,200 Z"
                            fill="#EAF0E4"
                            fillOpacity="0.90"
                        />
                        <path
                            d="M0,104 C240,48 480,160 720,104 C960,48 1200,160 1440,104"
                            fill="none"
                            stroke="#68765B"
                            strokeOpacity="0.24"
                            strokeWidth="2"
                        />
                    </svg>
                ))}
            </motion.div>

            {/* Wave 4: Bright ivory foreground wave merging seamlessly into page canvas (moves right cleanly) */}
            <motion.div
                className="absolute bottom-0 left-0 flex h-[54%] w-[200%] will-change-transform"
                animate={prefersReduced ? undefined : { x: ['-50%', '0%'] }}
                transition={{
                    x: { duration: 11, repeat: Infinity, ease: 'linear' },
                }}
            >
                {[0, 1].map((copyIdx) => (
                    <svg
                        key={copyIdx}
                        viewBox="0 0 1440 200"
                        preserveAspectRatio="none"
                        className="block h-full w-1/2 shrink-0"
                    >
                        <path
                            d="M0,120 C240,164 480,76 720,120 C960,164 1200,76 1440,120 L1440,200 L0,200 Z"
                            fill="#F6F5F1"
                        />
                    </svg>
                ))}
            </motion.div>
        </div>
    );
}

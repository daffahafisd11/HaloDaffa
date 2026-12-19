import {
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    ArrowUp,
    Cpu,
    Database,
    GitBranch,
    Lock,
    Server,
    Terminal as TerminalIcon,
} from 'lucide-react';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PublicLayout } from '@/components/PublicLayout';
import { SeoHead } from '@/components/SeoHead';
import { useAudio } from '@/features/audio/AudioContext';
import { useDeva } from '@/features/deva/hooks/useDeva';
import { useLocale } from '@/hooks/useLocale';
import { SeoMeta } from '@/types/portfolio';

type GameTab = 'snake' | 'typing' | 'puzzle' | 'memory';

export default function Games({ seo }: { seo: SeoMeta }) {
    const [tab, setTab] = useState<GameTab>('snake');
    const { dict } = useLocale();
    const { playSound } = useAudio();
    const { highlightedSectionId, notifyState } = useDeva();

    const isHighlighted = highlightedSectionId === 'games-hub';

    const tabs: { id: GameTab; label: string }[] = [
        { id: 'snake', label: dict.games.tabs.snake },
        { id: 'typing', label: dict.games.tabs.typing },
        { id: 'puzzle', label: dict.games.tabs.puzzle },
        { id: 'memory', label: dict.games.tabs.memory },
    ];

    return (
        <>
            <SeoHead seo={seo} />
            <div className="space-y-8">
                <header className="max-w-3xl">
                    <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                        {dict.games.eyebrow}
                    </p>
                    <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl" style={{ color: 'var(--text-primary)' }}>
                        {dict.games.title}
                    </h1>
                    <p className="mt-3 text-sm sm:text-base" style={{ color: 'var(--text-secondary)' }}>
                        {dict.games.subtitle}
                    </p>
                </header>

                <div className="flex flex-wrap gap-2" role="tablist" aria-label={dict.games.title}>
                    {tabs.map((item) => {
                        const active = tab === item.id;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => {
                                    setTab(item.id);
                                    playSound('notify');
                                }}
                                className="min-h-11 rounded-lg px-4 text-sm font-semibold transition-colors"
                                style={{
                                    backgroundColor: active ? 'var(--accent-solid)' : 'var(--bg-surface)',
                                    color: active ? 'var(--accent-solid-ink)' : 'var(--text-primary)',
                                }}
                            >
                                {item.label}
                            </button>
                        );
                    })}
                </div>

                <section
                    data-deva-section="games-hub"
                    className={`rounded-2xl border p-5 sm:p-8 ${isHighlighted ? 'deva-highlight-target' : ''}`}
                    style={{
                        backgroundColor: 'var(--bg-surface)',
                        borderColor: 'var(--border-subtle)',
                    }}
                >
                    {tab === 'snake' && <SnakeGame onDevaNotify={notifyState} />}
                    {tab === 'typing' && <CodeTypingGame onDevaNotify={notifyState} />}
                    {tab === 'puzzle' && <TerminalPuzzleGame onDevaNotify={notifyState} />}
                    {tab === 'memory' && <MemoryMatchGame onDevaNotify={notifyState} />}
                </section>
            </div>
        </>
    );
}

/* 1. SNAKE (Keyboard + Touch D-Pad + Canvas + Pause/Restart/GameOver) */
function SnakeGame({
    onDevaNotify,
}: {
    onDevaNotify: (state: 'success' | 'error' | 'speaking', msg: string) => void;
}) {
    const GRID = 16;
    const { dict } = useLocale();
    const { playSound } = useAudio();
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const [running, setRunning] = useState(false);
    const [paused, setPaused] = useState(false);
    const [gameOver, setGameOver] = useState(false);
    const [score, setScore] = useState(0);
    const [best, setBest] = useState<number>(() => {
        try {
            return Number(localStorage.getItem('halodaffa_snake_best') || '0');
        } catch {
            return 0;
        }
    });

    const snakeRef = useRef<Array<{ x: number; y: number }>>([
        { x: 8, y: 8 },
        { x: 7, y: 8 },
        { x: 6, y: 8 },
    ]);
    const dirRef = useRef<{ x: number; y: number }>({ x: 1, y: 0 });
    const nextDirRef = useRef<{ x: number; y: number }>({ x: 1, y: 0 });
    const foodRef = useRef<{ x: number; y: number }>({ x: 12, y: 8 });
    const scoreRef = useRef(0);

    const spawnFood = useCallback((body: Array<{ x: number; y: number }>) => {
        let candidate = { x: 0, y: 0 };
        do {
            candidate = {
                x: Math.floor(Math.random() * GRID),
                y: Math.floor(Math.random() * GRID),
            };
        } while (body.some((seg) => seg.x === candidate.x && seg.y === candidate.y));
        return candidate;
    }, []);

    const draw = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const size = canvas.width;
        const cell = size / GRID;

        ctx.fillStyle = '#FAF9F6';
        ctx.fillRect(0, 0, size, size);

        // Subtle grid
        ctx.strokeStyle = '#E4E2D9';
        ctx.lineWidth = 1;
        for (let i = 1; i < GRID; i++) {
            ctx.beginPath();
            ctx.moveTo(i * cell, 0);
            ctx.lineTo(i * cell, size);
            ctx.stroke();
            ctx.beginPath();
            ctx.moveTo(0, i * cell);
            ctx.lineTo(size, i * cell);
            ctx.stroke();
        }

        // Food
        ctx.fillStyle = '#B18A64';
        ctx.beginPath();
        ctx.roundRect(
            foodRef.current.x * cell + 3,
            foodRef.current.y * cell + 3,
            cell - 6,
            cell - 6,
            4
        );
        ctx.fill();

        // Snake
        snakeRef.current.forEach((seg, idx) => {
            ctx.fillStyle = idx === 0 ? '#68765B' : '#859377';
            ctx.beginPath();
            ctx.roundRect(seg.x * cell + 2, seg.y * cell + 2, cell - 4, cell - 4, 4);
            ctx.fill();
        });
    }, []);

    useEffect(() => {
        draw();
    }, [draw]);

    const startOrRestart = useCallback(() => {
        snakeRef.current = [
            { x: 8, y: 8 },
            { x: 7, y: 8 },
            { x: 6, y: 8 },
        ];
        dirRef.current = { x: 1, y: 0 };
        nextDirRef.current = { x: 1, y: 0 };
        foodRef.current = spawnFood(snakeRef.current);
        scoreRef.current = 0;
        setScore(0);
        setGameOver(false);
        setPaused(false);
        setRunning(true);
        playSound('gameStart');
        draw();
    }, [draw, playSound, spawnFood]);

    const steer = useCallback((nx: number, ny: number) => {
        const cur = dirRef.current;
        if (cur.x + nx === 0 && cur.y + ny === 0) return;
        nextDirRef.current = { x: nx, y: ny };
    }, []);

    useEffect(() => {
        const onKeyDown = (e: KeyboardEvent) => {
            if (!running) return;
            const key = e.key.toLowerCase();
            if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
                e.preventDefault();
            }
            if (key === 'arrowup' || key === 'w') steer(0, -1);
            else if (key === 'arrowdown' || key === 's') steer(0, 1);
            else if (key === 'arrowleft' || key === 'a') steer(-1, 0);
            else if (key === 'arrowright' || key === 'd') steer(1, 0);
            else if (key === ' ') {
                e.preventDefault();
                setPaused((p) => !p);
            }
        };
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [running, steer]);

    useEffect(() => {
        if (!running || paused || gameOver) return;

        const timer = window.setInterval(() => {
            dirRef.current = nextDirRef.current;
            const head = snakeRef.current[0];
            const nextHead = {
                x: head.x + dirRef.current.x,
                y: head.y + dirRef.current.y,
            };

            const hitWall =
                nextHead.x < 0 || nextHead.x >= GRID || nextHead.y < 0 || nextHead.y >= GRID;
            const hitSelf = snakeRef.current.some(
                (seg) => seg.x === nextHead.x && seg.y === nextHead.y
            );

            if (hitWall || hitSelf) {
                setGameOver(true);
                setRunning(false);
                playSound('gameError');
                onDevaNotify('error', `${dict.games.snake.gameOver} (${scoreRef.current})`);
                return;
            }

            const ateFood = nextHead.x === foodRef.current.x && nextHead.y === foodRef.current.y;
            const nextBody = [nextHead, ...snakeRef.current];
            if (!ateFood) {
                nextBody.pop();
            } else {
                const nextScore = scoreRef.current + 10;
                scoreRef.current = nextScore;
                setScore(nextScore);
                playSound('notify');
                foodRef.current = spawnFood(nextBody);
                setBest((prev) => {
                    if (nextScore > prev) {
                        try {
                            localStorage.setItem('halodaffa_snake_best', String(nextScore));
                        } catch {
                            // Ignore storage error.
                        }
                        return nextScore;
                    }
                    return prev;
                });
            }

            snakeRef.current = nextBody;
            draw();
        }, 150);

        return () => window.clearInterval(timer);
    }, [dict.games.snake.gameOver, draw, gameOver, onDevaNotify, paused, playSound, running, spawnFood]);

    return (
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                        <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                            {dict.games.snake.title}
                        </h2>
                        <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                            {dict.games.snake.desc}
                        </p>
                    </div>
                    <div className="flex gap-4 font-mono text-xs">
                        <span style={{ color: 'var(--text-secondary)' }}>
                            {dict.games.snake.score}: <strong style={{ color: 'var(--text-primary)' }}>{score}</strong>
                        </span>
                        <span style={{ color: 'var(--accent)' }}>
                            {dict.games.snake.best}: <strong>{best}</strong>
                        </span>
                    </div>
                </div>

                <div className="flex flex-wrap gap-2">
                    <button
                        type="button"
                        onClick={startOrRestart}
                        className="min-h-11 rounded-lg px-4 text-xs font-semibold"
                        style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-solid-ink)' }}
                    >
                        {running || gameOver ? dict.games.snake.restart : dict.games.snake.start}
                    </button>
                    {running && !gameOver && (
                        <button
                            type="button"
                            onClick={() => setPaused((p) => !p)}
                            className="min-h-11 rounded-lg px-4 text-xs font-semibold"
                            style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-primary)' }}
                        >
                            {paused ? dict.games.snake.resume : dict.games.snake.pause}
                        </button>
                    )}
                </div>

                {gameOver && (
                    <p role="status" className="font-mono text-sm font-semibold" style={{ color: 'var(--status-error)' }}>
                        {dict.games.snake.gameOver} ({score})
                    </p>
                )}

                {/* Mobile & Touch D-Pad Controls */}
                <div className="pt-2">
                    <div className="grid w-44 grid-cols-3 gap-2">
                        <div />
                        <button
                            type="button"
                            aria-label="Up"
                            onClick={() => steer(0, -1)}
                            className="flex h-12 items-center justify-center rounded-lg"
                            style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-primary)' }}
                        >
                            <ArrowUp className="h-5 w-5" />
                        </button>
                        <div />
                        <button
                            type="button"
                            aria-label="Left"
                            onClick={() => steer(-1, 0)}
                            className="flex h-12 items-center justify-center rounded-lg"
                            style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-primary)' }}
                        >
                            <ArrowLeft className="h-5 w-5" />
                        </button>
                        <button
                            type="button"
                            aria-label="Down"
                            onClick={() => steer(0, 1)}
                            className="flex h-12 items-center justify-center rounded-lg"
                            style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-primary)' }}
                        >
                            <ArrowDown className="h-5 w-5" />
                        </button>
                        <button
                            type="button"
                            aria-label="Right"
                            onClick={() => steer(1, 0)}
                            className="flex h-12 items-center justify-center rounded-lg"
                            style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-primary)' }}
                        >
                            <ArrowRight className="h-5 w-5" />
                        </button>
                    </div>
                </div>
            </div>

            <div className="flex justify-center lg:col-span-6 lg:justify-end">
                <canvas
                    ref={canvasRef}
                    width={320}
                    height={320}
                    className="w-full max-w-[320px] rounded-xl border"
                    style={{ borderColor: 'var(--border-strong)' }}
                />
            </div>
        </div>
    );
}

/* 2. CODE TYPING CHALLENGE */
const CODE_SNIPPETS = [
    'Route::post("/contact", [ContactController::class, "store"])->middleware("throttle:6,1");',
    'SELECT slug, title_en FROM projects WHERE is_published = true ORDER BY sort_order;',
    'const filtered = projects.filter((item) => item.category === selectedCategory);',
    'php artisan migrate:fresh --seed && php artisan test',
];

function CodeTypingGame({
    onDevaNotify,
}: {
    onDevaNotify: (state: 'success' | 'error' | 'speaking', msg: string) => void;
}) {
    const { dict } = useLocale();
    const { playSound } = useAudio();
    const [idx, setIdx] = useState(0);
    const [typed, setTyped] = useState('');
    const [startedAt, setStartedAt] = useState<number | null>(null);
    const [elapsedSec, setElapsedSec] = useState(0);
    const [doneStats, setDoneStats] = useState<{ wpm: number; accuracy: number } | null>(null);

    const target = CODE_SNIPPETS[idx];

    useEffect(() => {
        if (!startedAt || doneStats) return;
        const timer = window.setInterval(() => {
            setElapsedSec(Math.floor((performance.now() - startedAt) / 1000));
        }, 250);
        return () => window.clearInterval(timer);
    }, [doneStats, startedAt]);

    const handleChange = (val: string) => {
        if (doneStats) return;
        if (!startedAt && val.length > 0) {
            setStartedAt(performance.now());
            playSound('gameStart');
        }
        setTyped(val);

        if (val.length >= target.length) {
            const elapsedMin = Math.max((performance.now() - (startedAt ?? performance.now())) / 60000, 0.02);
            let correctChars = 0;
            for (let i = 0; i < target.length; i++) {
                if (val[i] === target[i]) correctChars++;
            }
            const accuracy = Math.round((correctChars / target.length) * 100);
            const wpm = Math.round(target.length / 5 / elapsedMin);
            setDoneStats({ wpm, accuracy });
            playSound('gameSuccess');
            onDevaNotify('success', `${wpm} WPM • ${accuracy}%`);
        }
    };

    const nextSnippet = () => {
        setIdx((prev) => (prev + 1) % CODE_SNIPPETS.length);
        setTyped('');
        setStartedAt(null);
        setElapsedSec(0);
        setDoneStats(null);
        playSound('gameStart');
    };

    let liveCorrect = 0;
    for (let i = 0; i < typed.length; i++) {
        if (typed[i] === target[i]) liveCorrect++;
    }
    const liveAccuracy = typed.length > 0 ? Math.round((liveCorrect / typed.length) * 100) : 100;

    return (
        <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                        {dict.games.typing.title}
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {dict.games.typing.desc}
                    </p>
                </div>
                <div className="flex gap-4 font-mono text-xs">
                    <span style={{ color: 'var(--text-secondary)' }}>
                        {dict.games.typing.time}: <strong style={{ color: 'var(--text-primary)' }}>{elapsedSec}s</strong>
                    </span>
                    <span style={{ color: 'var(--accent)' }}>
                        {dict.games.typing.accuracy}: <strong>{doneStats?.accuracy ?? liveAccuracy}%</strong>
                    </span>
                </div>
            </div>

            <div
                className="overflow-x-auto rounded-xl border p-4 font-mono text-xs leading-relaxed sm:text-sm"
                style={{
                    backgroundColor: 'var(--code-bg)',
                    borderColor: 'var(--code-border)',
                }}
                aria-live="polite"
            >
                {target.split('').map((ch, i) => {
                    let color = 'var(--code-secondary)';
                    if (i < typed.length) {
                        color = typed[i] === ch ? 'var(--code-success)' : 'var(--code-error)';
                    }
                    return (
                        <span key={i} style={{ color }}>
                            {ch}
                        </span>
                    );
                })}
            </div>

            {doneStats && (
                <p role="status" className="font-mono text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                    {dict.games.typing.completed} ({doneStats.wpm} WPM, {doneStats.accuracy}%)
                </p>
            )}

            <div className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="code-typing-input" className="sr-only">
                    {dict.games.typing.placeholder}
                </label>
                <input
                    id="code-typing-input"
                    type="text"
                    value={typed}
                    onChange={(e) => handleChange(e.target.value)}
                    placeholder={dict.games.typing.placeholder}
                    autoComplete="off"
                    spellCheck={false}
                    className="min-h-11 flex-1 rounded-lg border px-3 font-mono text-sm"
                    style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-strong)',
                        color: 'var(--text-primary)',
                    }}
                />
                <button
                    type="button"
                    onClick={nextSnippet}
                    className="min-h-11 rounded-lg px-4 text-xs font-semibold"
                    style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-primary)' }}
                >
                    {dict.games.typing.restart}
                </button>
            </div>
        </div>
    );
}

/* 3. TERMINAL PUZZLE */
const PUZZLE_LEVELS = [
    {
        id: 1,
        promptId: 'Tampilkan isi direktori kerja saat ini secara lengkap (termasuk berkas tersembunyi).',
        promptEn: 'List all files in the current directory including hidden dotfiles.',
        validAnswers: ['ls -la', 'ls -al', 'ls -a -l', 'ls -l -a'],
    },
    {
        id: 2,
        promptId: 'Buat branch Git baru bernama "feature/deva" dan langsung berpindah ke branch tersebut.',
        promptEn: 'Create a new Git branch named "feature/deva" and switch to it immediately.',
        validAnswers: ['git checkout -b feature/deva', 'git switch -c feature/deva'],
    },
    {
        id: 3,
        promptId: 'Jalankan seluruh migrasi Laravel dari awal beserta Seeder.',
        promptEn: 'Run fresh Laravel migrations along with database seeding.',
        validAnswers: ['php artisan migrate:fresh --seed'],
    },
];

function TerminalPuzzleGame({
    onDevaNotify,
}: {
    onDevaNotify: (state: 'success' | 'error' | 'speaking', msg: string) => void;
}) {
    const { locale, dict } = useLocale();
    const { playSound } = useAudio();
    const [levelIdx, setLevelIdx] = useState(0);
    const [answer, setAnswer] = useState('');
    const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
    const [finished, setFinished] = useState(false);

    const level = PUZZLE_LEVELS[levelIdx];

    const checkAnswer = (e: React.FormEvent) => {
        e.preventDefault();
        const normalized = answer.trim().replace(/\s+/g, ' ').toLowerCase();
        if (level.validAnswers.includes(normalized)) {
            setStatus('correct');
            playSound('gameSuccess');
            onDevaNotify('success', dict.games.puzzle.correct);
        } else {
            setStatus('wrong');
            playSound('gameError');
            onDevaNotify('error', dict.games.puzzle.wrong);
        }
    };

    const nextLevel = () => {
        if (levelIdx + 1 >= PUZZLE_LEVELS.length) {
            setFinished(true);
        } else {
            setLevelIdx((i) => i + 1);
            setAnswer('');
            setStatus('idle');
        }
    };

    const restart = () => {
        setLevelIdx(0);
        setAnswer('');
        setStatus('idle');
        setFinished(false);
        playSound('gameStart');
    };

    if (finished) {
        return (
            <div className="space-y-4">
                <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                    {dict.games.puzzle.completed}
                </h2>
                <button
                    type="button"
                    onClick={restart}
                    className="min-h-11 rounded-lg px-5 text-xs font-semibold"
                    style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-solid-ink)' }}
                >
                    {dict.games.puzzle.restart}
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-5">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                        {dict.games.puzzle.title}
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {dict.games.puzzle.desc}
                    </p>
                </div>
                <span className="font-mono text-xs" style={{ color: 'var(--accent)' }}>
                    {dict.games.puzzle.level} {levelIdx + 1} / {PUZZLE_LEVELS.length}
                </span>
            </div>

            <div className="rounded-xl p-4" style={{ backgroundColor: 'var(--bg-inset)' }}>
                <p className="font-mono text-xs uppercase" style={{ color: 'var(--accent)' }}>
                    {dict.games.puzzle.objective}
                </p>
                <p className="mt-1.5 text-sm sm:text-base" style={{ color: 'var(--text-primary)' }}>
                    {locale === 'en' ? level.promptEn : level.promptId}
                </p>
            </div>

            <form onSubmit={checkAnswer} className="flex flex-col gap-3 sm:flex-row">
                <label htmlFor="terminal-puzzle-input" className="sr-only">
                    {dict.games.puzzle.placeholder}
                </label>
                <input
                    id="terminal-puzzle-input"
                    type="text"
                    value={answer}
                    onChange={(e) => setAnswer(e.target.value)}
                    placeholder={dict.games.puzzle.placeholder}
                    autoComplete="off"
                    spellCheck={false}
                    className="min-h-11 flex-1 rounded-lg border px-3 font-mono text-sm"
                    style={{
                        backgroundColor: 'var(--bg-canvas)',
                        borderColor: 'var(--border-strong)',
                        color: 'var(--text-primary)',
                    }}
                />
                <button
                    type="submit"
                    className="min-h-11 rounded-lg px-5 text-xs font-semibold"
                    style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-solid-ink)' }}
                >
                    {dict.games.puzzle.check}
                </button>
            </form>

            {status === 'correct' && (
                <div className="flex flex-wrap items-center gap-3">
                    <p role="status" className="text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                        {dict.games.puzzle.correct}
                    </p>
                    <button
                        type="button"
                        onClick={nextLevel}
                        className="min-h-10 rounded-lg px-4 text-xs font-semibold"
                        style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-primary)' }}
                    >
                        {dict.games.puzzle.next}
                    </button>
                </div>
            )}

            {status === 'wrong' && (
                <p role="status" className="text-sm font-semibold" style={{ color: 'var(--status-error)' }}>
                    {dict.games.puzzle.wrong}
                </p>
            )}
        </div>
    );
}

/* 4. MEMORY MATCH */
const ICON_POOL = [
    { key: 'server', Icon: Server },
    { key: 'database', Icon: Database },
    { key: 'git', Icon: GitBranch },
    { key: 'terminal', Icon: TerminalIcon },
    { key: 'lock', Icon: Lock },
    { key: 'cpu', Icon: Cpu },
];

function buildDeck() {
    const doubled = [...ICON_POOL, ...ICON_POOL].map((item, index) => ({
        uid: index,
        key: item.key,
        Icon: item.Icon,
    }));
    for (let i = doubled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [doubled[i], doubled[j]] = [doubled[j], doubled[i]];
    }
    return doubled;
}

function MemoryMatchGame({
    onDevaNotify,
}: {
    onDevaNotify: (state: 'success' | 'error' | 'speaking', msg: string) => void;
}) {
    const { dict } = useLocale();
    const { playSound } = useAudio();
    const [deck, setDeck] = useState(() => buildDeck());
    const [flipped, setFlipped] = useState<number[]>([]);
    const [matchedKeys, setMatchedKeys] = useState<string[]>([]);
    const [moves, setMoves] = useState(0);
    const [seconds, setSeconds] = useState(0);
    const [started, setStarted] = useState(false);

    const won = matchedKeys.length === ICON_POOL.length;

    useEffect(() => {
        if (!started || won) return;
        const t = window.setInterval(() => setSeconds((s) => s + 1), 1000);
        return () => window.clearInterval(t);
    }, [started, won]);

    const handleCardClick = (uid: number, key: string) => {
        if (flipped.length === 2 || flipped.includes(uid) || matchedKeys.includes(key)) return;
        if (!started) {
            setStarted(true);
            playSound('gameStart');
        }

        const nextFlipped = [...flipped, uid];
        setFlipped(nextFlipped);

        if (nextFlipped.length === 2) {
            setMoves((m) => m + 1);
            const [firstUid, secondUid] = nextFlipped;
            const first = deck.find((d) => d.uid === firstUid);
            const second = deck.find((d) => d.uid === secondUid);

            if (first && second && first.key === second.key) {
                const nextMatched = [...matchedKeys, first.key];
                setMatchedKeys(nextMatched);
                setFlipped([]);
                playSound('notify');
                if (nextMatched.length === ICON_POOL.length) {
                    playSound('gameSuccess');
                    onDevaNotify('success', dict.games.memory.won);
                }
            } else {
                window.setTimeout(() => setFlipped([]), 650);
            }
        }
    };

    const restart = () => {
        setDeck(buildDeck());
        setFlipped([]);
        setMatchedKeys([]);
        setMoves(0);
        setSeconds(0);
        setStarted(false);
        playSound('gameStart');
    };

    return (
        <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                    <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                        {dict.games.memory.title}
                    </h2>
                    <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--text-secondary)' }}>
                        {dict.games.memory.desc}
                    </p>
                </div>
                <div className="flex gap-4 font-mono text-xs">
                    <span style={{ color: 'var(--text-secondary)' }}>
                        {dict.games.memory.moves}: <strong style={{ color: 'var(--text-primary)' }}>{moves}</strong>
                    </span>
                    <span style={{ color: 'var(--accent)' }}>
                        {dict.games.memory.time}: <strong>{seconds}s</strong>
                    </span>
                </div>
            </div>

            <div className="grid max-w-md grid-cols-4 gap-3">
                {deck.map((card) => {
                    const isRevealed = flipped.includes(card.uid) || matchedKeys.includes(card.key);
                    const Icon = card.Icon;
                    return (
                        <button
                            key={card.uid}
                            type="button"
                            onClick={() => handleCardClick(card.uid, card.key)}
                            aria-label={isRevealed ? card.key : `Card ${card.uid + 1}`}
                            className="flex h-16 items-center justify-center rounded-xl border transition-colors sm:h-20"
                            style={{
                                backgroundColor: matchedKeys.includes(card.key)
                                    ? 'var(--accent-muted)'
                                    : isRevealed
                                      ? 'var(--bg-panel)'
                                      : 'var(--bg-inset)',
                                borderColor: isRevealed ? 'var(--accent)' : 'var(--border-subtle)',
                                color: isRevealed ? 'var(--accent)' : 'var(--text-secondary)',
                            }}
                        >
                            {isRevealed ? <Icon className="h-6 w-6" /> : <span className="font-mono text-xs">?</span>}
                        </button>
                    );
                })}
            </div>

            {won && (
                <p role="status" className="text-sm font-semibold" style={{ color: 'var(--accent)' }}>
                    {dict.games.memory.won}
                </p>
            )}

            <button
                type="button"
                onClick={restart}
                className="min-h-11 rounded-lg px-4 text-xs font-semibold"
                style={{ backgroundColor: 'var(--bg-panel)', color: 'var(--text-primary)' }}
            >
                {dict.games.memory.restart}
            </button>
        </div>
    );
}

Games.layout = (page: React.ReactNode) => <PublicLayout>{page}</PublicLayout>;

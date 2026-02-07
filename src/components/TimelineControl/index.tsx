import React, { useState, useEffect, useRef } from 'react';
import { useStore } from '../../store/useStore';

export const TimelineControl: React.FC = () => {
    const { currentYear, setYear } = useStore();
    const [isPlaying, setIsPlaying] = useState(false);
    const [speed, setSpeed] = useState<1 | 2 | 5 | 10>(2); // Default 2x
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const minYear = 1050;
    const maxYear = 1111;

    // Play/Pause logic
    useEffect(() => {
        if (isPlaying) {
            intervalRef.current = setInterval(() => {
                setYear((prev: number) => {
                    if (prev >= maxYear) {
                        setIsPlaying(false);
                        return maxYear;
                    }
                    return prev + 1;
                });
            }, 1000 / speed);
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isPlaying, speed, maxYear, setYear]);

    // Keyboard controls
    useEffect(() => {
        const handleKeyPress = (e: KeyboardEvent) => {
            // Only capture if not typing in input
            if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

            switch (e.key) {
                case ' ':
                    e.preventDefault();
                    setIsPlaying(prev => !prev);
                    break;
                case 'ArrowLeft':
                    setYear(Math.max(minYear, currentYear - 1));
                    break;
                case 'ArrowRight':
                    setYear(Math.min(maxYear, currentYear + 1));
                    break;
            }
        };

        window.addEventListener('keydown', handleKeyPress);
        return () => window.removeEventListener('keydown', handleKeyPress);
    }, [currentYear, minYear, maxYear, setYear]);

    // Hijri date conversion (Approximate)
    const toHijri = (gregorian: number): number => {
        return Math.floor((gregorian - 622) * 1.030684);
    };

    return (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-4xl bg-white/90 backdrop-blur border border-gold/30 rounded-xl shadow-2xl p-4 z-[2000] flex flex-col gap-3">

            {/* Controls Row */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    {/* Playback Controls */}
                    <div className="flex items-center gap-2">
                        <button
                            onClick={() => setYear(Math.max(minYear, currentYear - 1))}
                            disabled={currentYear <= minYear}
                            className="p-2 hover:bg-ink/5 rounded-full disabled:opacity-30"
                        >
                            ⏮️
                        </button>
                        <button
                            onClick={() => setIsPlaying(!isPlaying)}
                            className="w-10 h-10 bg-ink text-gold rounded-full flex items-center justify-center hover:scale-105 transition-transform"
                        >
                            {isPlaying ? '⏸️' : '▶️'}
                        </button>
                        <button
                            onClick={() => setYear(Math.min(maxYear, currentYear + 1))}
                            disabled={currentYear >= maxYear}
                            className="p-2 hover:bg-ink/5 rounded-full disabled:opacity-30"
                        >
                            ⏭️
                        </button>
                    </div>

                    {/* Speed Selector */}
                    <select
                        value={speed}
                        onChange={(e) => setSpeed(Number(e.target.value) as any)}
                        className="bg-transparent border border-ink/20 rounded px-2 py-1 text-xs font-bold text-ink hover:bg-ink/5 focus:outline-none"
                    >
                        <option value={1}>1x Speed</option>
                        <option value={2}>2x Speed</option>
                        <option value={5}>5x Speed</option>
                        <option value={10}>10x Speed</option>
                    </select>
                </div>

                {/* Year Display */}
                <div className="text-right">
                    <div className="text-3xl font-serif font-bold text-ink tabular-nums leading-none">
                        {currentYear} <span className="text-sm font-sans font-normal text-ink/50">CE</span>
                    </div>
                    <div className="text-xs font-serif text-gold font-bold tabular-nums">
                        {toHijri(currentYear)} <span className="font-sans font-normal text-ink/40">AH</span>
                    </div>
                </div>
            </div>

            {/* Slider & Milestones */}
            <div className="relative pt-2 pb-2">
                <input
                    type="range"
                    min={minYear}
                    max={maxYear}
                    value={currentYear}
                    onChange={(e) => setYear(Number(e.target.value))}
                    className="w-full h-2 bg-ink/10 rounded-full appearance-none cursor-pointer accent-ink hover:accent-gold transition-all"
                    style={{
                        background: `linear-gradient(to right, 
              #8B4513 0%, 
              #8B4513 ${((currentYear - minYear) / (maxYear - minYear)) * 100}%, 
              #e5e7eb ${((currentYear - minYear) / (maxYear - minYear)) * 100}%, 
              #e5e7eb 100%)`
                    }}
                />

                {/* Milestones */}
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                    <Milestone year={1071} range={[minYear, maxYear]} label="Malazgirt" />
                    <Milestone year={1091} range={[minYear, maxYear]} label="Gazali" />
                    <Milestone year={1095} range={[minYear, maxYear]} label="Crusades" />
                    <Milestone year={1111} range={[minYear, maxYear]} label="End" />
                </div>
            </div>
        </div>
    );
};

const Milestone = ({ year, range, label }: { year: number, range: [number, number], label: string }) => {
    const [min, max] = range;
    const position = ((year - min) / (max - min)) * 100;

    return (
        <div
            className="absolute top-4 -translate-x-1/2 flex flex-col items-center group"
            style={{ left: `${position}%` }}
        >
            <div className="w-1 h-3 bg-ink/30 group-hover:bg-ink group-hover:h-4 transition-all mb-1" />
            <div className="text-[10px] font-bold text-ink/0 group-hover:text-ink transition-all uppercase tracking-wider backdrop-blur-sm bg-white/50 px-1 rounded">
                {label}
            </div>
        </div>
    );
};

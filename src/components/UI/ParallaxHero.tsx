import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Compass } from 'lucide-react';

export const ParallaxHero: React.FC<{ onEnter: () => void }> = ({ onEnter }) => {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth - 0.5) * 20, // -10 to 10
                y: (e.clientY / window.innerHeight - 0.5) * 20
            });
        };
        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    return (
        <div className="fixed inset-0 z-[5000] bg-ink overflow-hidden flex flex-col items-center justify-center font-serif">
            {/* Layer 1: Background (Sky/Stars) */}
            <motion.div
                className="absolute inset-[-50px] bg-gradient-to-b from-[#0f172a] via-[#1e1b4b] to-[#312e81]"
                style={{
                    x: mousePosition.x * -1,
                    y: mousePosition.y * -1
                }}
            >
                {/* CSS Stars */}
                <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
                <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(white 2px, transparent 2px)', backgroundSize: '120px 120px', backgroundPosition: '20px 20px' }}></div>
            </motion.div>

            {/* Layer 2: Midground (City Skyline - SVG) */}
            <motion.div
                className="absolute bottom-[-20px] left-[-50px] right-[-50px] h-[40vh] bg-contain bg-bottom bg-no-repeat opacity-80"
                style={{
                    x: mousePosition.x * -2,
                    y: mousePosition.y * -2
                }}
            >
                <svg viewBox="0 0 1440 320" className="w-full h-full text-[#1e1b4b] fill-current drop-shadow-2xl" preserveAspectRatio="none">
                    <path fillOpacity="1" d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,250.7C960,235,1056,181,1152,165.3C1248,149,1344,171,1392,181.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
                    {/* Simplified Domes/Minarets */}
                    <rect x="200" y="150" width="40" height="100" rx="20" />
                    <rect x="250" y="100" width="10" height="150" />
                    <circle cx="255" cy="100" r="10" />
                    <rect x="800" y="180" width="60" height="80" rx="30" />
                    <rect x="870" y="120" width="10" height="140" />
                    <circle cx="875" cy="120" r="10" />
                </svg>
            </motion.div>

            {/* Title Content */}
            <div className="relative z-10 text-center text-parchment p-12 bg-black/40 backdrop-blur-md rounded-2xl border border-gold/30 shadow-2xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.5 }}
                >
                    <Compass size={80} className="mx-auto mb-6 text-gold animate-spin-slow opacity-90" />
                    <h1 className="text-7xl md:text-9xl font-serif font-bold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-b from-gold via-amber-200 to-amber-700 drop-shadow-sm">
                        PORTAL HECH
                    </h1>
                    <p className="text-xl md:text-3xl font-light tracking-[0.2em] text-parchment/90 mb-10 border-b border-gold/40 pb-4 inline-block">
                        HISTORY REIMAGINED
                    </p>

                    <div>
                        <button
                            onClick={onEnter}
                            className="group relative px-10 py-5 bg-transparent border-2 border-gold text-gold font-bold text-lg tracking-widest uppercase hover:bg-gold hover:text-ink transition-all duration-500 overflow-hidden rounded-sm"
                        >
                            <span className="relative z-10">Enter The Portal</span>
                            <div className="absolute inset-0 bg-gold transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
                        </button>
                    </div>
                </motion.div>
            </div>

            {/* Layer 3: Foreground (Arch/Vignette - CSS/SVG) */}
            <motion.div
                className="absolute inset-[-20px] pointer-events-none"
                style={{
                    x: mousePosition.x * -4,
                    y: mousePosition.y * -4
                }}
            >
                {/* Vignette */}
                <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/80"></div>
                {/* Side Columns (CSS) */}
                <div className="absolute left-0 top-0 bottom-0 w-32 bg-stone-900 shadow-2xl skew-x-2 border-r border-stone-800"></div>
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-stone-900 shadow-2xl -skew-x-2 border-l border-stone-800"></div>
            </motion.div>
        </div>
    );
};

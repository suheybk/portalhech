import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, Check } from 'lucide-react';

const STEPS = [
    {
        target: 'body', // Center modal
        title: 'Welcome to PortalHech',
        content: 'Your journey through the Great Seljuk Empire and beyond starts here. Let us show you around.',
        position: 'center'
    },
    {
        target: '.timeline-container', // Class we need to add to timeline
        title: 'Master Time',
        content: 'Use the Timeline to jump between centuries. Press SPACE to play/pause history.',
        position: 'bottom'
    },
    {
        target: '.sidebar-container', // Class needed for sidebar
        title: 'Explore Layers',
        content: 'Search cities, toggle military battles, or create your own stories in the Editor.',
        position: 'left'
    }
];

export const OnboardingTour: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
    const [stepIndex, setStepIndex] = useState(0);
    const step = STEPS[stepIndex];

    const isLastStep = stepIndex === STEPS.length - 1;

    const handleNext = () => {
        if (isLastStep) {
            onComplete();
        } else {
            setStepIndex(prev => prev + 1);
        }
    };

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[4000] pointer-events-none flex items-center justify-center p-4"
            >
                {/* Backdrop with hole highlight logic is complex to customize quickly. 
                    We will use a simple centered card for Step 1, and positioned cards for others implies we know coordinates.
                    For MVP phase, let's keep it centered but descriptive. */}

                <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] pointer-events-auto" />

                <motion.div
                    key={stepIndex}
                    initial={{ scale: 0.9, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    transition={{ type: 'spring' }}
                    className="relative z-[4001] bg-parchment border-2 border-gold rounded-xl p-6 max-w-md w-full shadow-2xl pointer-events-auto"
                >
                    <button
                        onClick={onComplete}
                        className="absolute top-2 right-2 text-ink/40 hover:text-ink"
                    >
                        <X size={20} />
                    </button>

                    <h3 className="text-2xl font-serif font-bold text-ink mb-2">{step.title}</h3>
                    <p className="text-ink/80 mb-6 leading-relaxed">
                        {step.content}
                    </p>

                    <div className="flex justify-between items-center">
                        <div className="flex gap-1">
                            {STEPS.map((_, i) => (
                                <div
                                    key={i}
                                    className={`w-2 h-2 rounded-full transition-colors ${i === stepIndex ? 'bg-gold' : 'bg-ink/20'}`}
                                />
                            ))}
                        </div>

                        <button
                            onClick={handleNext}
                            className="flex items-center gap-2 px-6 py-2 bg-ink text-gold font-bold rounded-lg hover:bg-ink/90 transition-colors"
                        >
                            {isLastStep ? 'Finish' : 'Next'}
                            {isLastStep ? <Check size={16} /> : <ChevronRight size={16} />}
                        </button>
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, MapPin, Calendar, Activity } from 'lucide-react';
import { JourneyStop } from '../../types/journey';

interface DetailPanelProps {
    stop: JourneyStop | null;
    onClose: () => void;
}

export const DetailPanel: React.FC<DetailPanelProps> = ({ stop, onClose }) => {
    return (
        <AnimatePresence>
            {stop && (
                <motion.div
                    initial={{ x: '100%', opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: '100%', opacity: 0 }}
                    transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                    className="fixed top-0 right-0 h-full w-full md:w-96 bg-parchment/95 backdrop-blur-sm shadow-2xl z-[2000] border-l border-gold overflow-y-auto"
                >
                    <div className="p-6 relative min-h-full">
                        <button
                            onClick={onClose}
                            className="absolute top-4 right-4 p-2 hover:bg-ink/10 rounded-full transition-colors"
                        >
                            <X className="w-6 h-6 text-ink" />
                        </button>

                        <div className="mt-8 space-y-6">
                            {/* Header */}
                            <div className="border-b border-ink/20 pb-6">
                                <div className="flex items-center gap-2 mb-2 text-gold font-bold uppercase tracking-widest text-xs">
                                    <MapPin className="w-4 h-4" />
                                    <span>{stop.coordinates.lat.toFixed(2)}°N, {stop.coordinates.lng.toFixed(2)}°E</span>
                                </div>
                                <h2 className="text-4xl font-serif text-ink font-bold mb-1">{stop.city}</h2>
                                <h3 className="text-2xl font-serif text-terra-cotta mb-4 font-medium">{stop.cityAr}</h3>

                                <div className="flex items-center gap-2 text-ink/80 bg-white/50 p-3 rounded-lg border border-ink/10">
                                    <Calendar className="w-5 h-5" />
                                    <span className="font-semibold">{stop.yearStart} - {stop.yearEnd} CE</span>
                                </div>
                            </div>

                            {/* Description */}
                            <div className="space-y-4">
                                <p className="text-lg leading-relaxed text-ink/90 font-serif">
                                    {stop.description}
                                </p>
                                <div dir="rtl" className="text-lg leading-relaxed text-ink/90 font-serif font-arabic border-r-4 border-terra-cotta pr-4 py-1 bg-white/30">
                                    {stop.descriptionAr}
                                </div>
                            </div>

                            {/* Works */}
                            {stop.works.length > 0 && (
                                <div className="bg-white/40 p-5 rounded-xl border border-gold/30">
                                    <div className="flex items-center gap-2 mb-4 text-ink font-bold">
                                        <BookOpen className="w-5 h-5" />
                                        <h4 className="uppercase tracking-wide text-sm">Key Works</h4>
                                    </div>
                                    <ul className="space-y-4">
                                        {stop.works.map((work, idx) => (
                                            <li key={idx} className="group cursor-default">
                                                <div className="font-bold text-terra-cotta group-hover:text-ink transition-colors">
                                                    {work.title}
                                                </div>
                                                <div className="text-sm text-ink/60 mb-1">{work.titleAr}</div>
                                                <div className="text-sm text-ink/80 italic">{work.description}</div>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Activities */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2 mb-2 text-ink font-bold">
                                    <Activity className="w-5 h-5" />
                                    <h4 className="uppercase tracking-wide text-sm">Activities</h4>
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {stop.activities.map((act, i) => (
                                        <span key={i} className="px-3 py-1 bg-ink text-parchment text-xs rounded-full shadow-sm">
                                            {act}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex flex-wrap gap-2 justify-end" dir="rtl">
                                    {stop.activitiesAr.map((act, i) => (
                                        <span key={i} className="px-3 py-1 bg-terra-cotta text-white text-xs rounded-full shadow-sm">
                                            {act}
                                        </span>
                                    ))}
                                </div>
                            </div>

                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

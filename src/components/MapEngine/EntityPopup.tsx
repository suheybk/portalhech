import { Crown, Building, Map, Users, Sword, User } from 'lucide-react';
import { WikiCard } from './WikiCard';

interface EntityPopupProps {
    entity: any; // Using loose typing for now to match the flexible GeoJSON properties
    year: number;
}

export const EntityPopup: React.FC<EntityPopupProps> = ({ entity, year }) => {
    if (!entity) return null;

    return (
        <div className="min-w-[300px] max-w-[350px] font-sans text-ink">
            {/* Header */}
            <div
                className="border-b-4 pb-2 mb-3"
                style={{ borderColor: entity.color || '#ccc' }}
            >
                <h2 className="text-xl font-serif font-bold leading-none">{entity.name}</h2>
                <p className="text-sm font-serif text-ink/60 mt-1 italic">{entity.nameAr}</p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 gap-2 mb-4">
                <Stat icon={<Crown size={14} />} label="Ruler" value={entity.ruler} />
                <Stat icon={<Building size={14} />} label="Capital" value={entity.capital} />
                <Stat icon={<Map size={14} />} label="Area" value={`${(entity.area / 1000000).toFixed(1)}M km²`} />
                <Stat icon={<Users size={14} />} label="Pop." value={`~${entity.population}M`} />
            </div>

            {/* Timeline Bar */}
            <div className="mb-4">
                <div className="flex justify-between text-[10px] text-ink/60 font-bold uppercase mb-1">
                    <span>{entity.foundedYear}</span>
                    <span>{entity.endYear || 'Present'}</span>
                </div>
                <div className="h-2 bg-ink/10 rounded-full relative overflow-hidden">
                    <div
                        className="absolute top-0 bottom-0 w-1 bg-ink shadow-[0_0_10px_rgba(0,0,0,0.5)] z-10"
                        style={{
                            left: `${Math.max(0, Math.min(100, ((year - entity.foundedYear) / (entity.endYear - entity.foundedYear)) * 100))}%`
                        }}
                    />
                    <div className="absolute inset-0 bg-gold/20" />
                </div>
            </div>

            {/* Military Stats */}
            {entity.military && (
                <div className="mb-4 bg-ink/5 p-2 rounded">
                    <h4 className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1">
                        <Sword size={12} /> Military Power
                    </h4>
                    <div className="space-y-1">
                        <PowerBar label="Land Army" value={entity.military.land} color="#8B4513" />
                        <PowerBar label="Naval Power" value={entity.military.naval} color="#4169E1" />
                        <PowerBar label="Tech Level" value={entity.military.tech} color="#D4AF37" />
                    </div>
                </div>
            )}

            {/* Notable Figures */}
            {entity.notableFigures && (
                <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-1">
                        <User size={12} /> Figures ({year})
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {entity.notableFigures.map((fig: any, i: number) => (
                            <span key={i} className="text-xs bg-white border border-ink/20 px-2 py-1 rounded-full flex items-center gap-1">
                                {fig.name}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Wikipedia Integration */}
            <div className="mt-2 border-t border-ink/10 pt-2">
                <WikiCard query={entity.name} />
            </div>
        </div>
    );
};

const Stat = ({ icon, label, value }: any) => (
    <div className="flex items-start gap-2">
        <div className="text-ink/40 mt-0.5">{icon}</div>
        <div>
            <div className="text-[10px] font-bold text-ink/40 uppercase">{label}</div>
            <div className="text-xs font-medium leading-tight">{value}</div>
        </div>
    </div>
);

const PowerBar = ({ label, value, color }: any) => (
    <div className="flex items-center gap-2 text-xs">
        <span className="w-20 text-ink/60">{label}</span>
        <div className="flex-1 h-1.5 bg-white rounded-full overflow-hidden">
            <div
                className="h-full rounded-full"
                style={{ width: `${value * 10}%`, background: color }}
            />
        </div>
        <span className="w-4 text-right font-bold">{value}</span>
    </div>
);

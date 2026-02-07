import { useStore } from '../../../store/useStore';
import { Globe, Sword, Building, Crown } from 'lucide-react';

export const LayersPanel = () => {
    const { visibleLayers, toggleLayer } = useStore();

    const layers = [
        { id: 'political', label: 'Empires & Borders', icon: <Crown size={16} />, color: 'text-blue-600' },
        { id: 'military', label: 'Battles & Conflicts', icon: <Sword size={16} />, color: 'text-red-600' },
        { id: 'cultural', label: 'Cultural Sites', icon: <Building size={16} />, color: 'text-amber-600' },
        { id: 'wikidata', label: 'Wikidata Live (Beta)', icon: <Globe size={16} />, color: 'text-purple-600' },
    ];

    return (
        <div className="p-4">
            <h2 className="text-lg font-bold font-serif text-ink mb-2">Map Layers</h2>
            <p className="text-xs text-ink/60 mb-4">Toggle data layers to customize your view.</p>

            <div className="space-y-2">
                {layers.map(layer => (
                    <button
                        key={layer.id}
                        onClick={() => toggleLayer(layer.id as any)}
                        className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${visibleLayers.includes(layer.id as any)
                            ? 'bg-ink/5 border-gold shadow-sm'
                            : 'bg-white border-ink/10 opacity-70 hover:opacity-100'
                            }`}
                    >
                        <div className="flex items-center gap-3">
                            <div className={`${layer.color}`}>{layer.icon}</div>
                            <span className="text-sm font-medium text-ink">{layer.label}</span>
                        </div>
                        <div className={`w-4 h-4 rounded-full border ${visibleLayers.includes(layer.id as any)
                            ? 'bg-gold border-gold'
                            : 'border-ink/20'
                            }`}>
                            {visibleLayers.includes(layer.id as any) && (
                                <div className="w-full h-full flex items-center justify-center text-white text-[10px]">✓</div>
                            )}
                        </div>
                    </button>
                ))}
            </div>

            <div className="mt-6 pt-4 border-t border-ink/10">
                <div className="text-xs font-bold text-ink/40 uppercase mb-2">Base Maps</div>
                <div className="grid grid-cols-2 gap-2">
                    {/* Base map switcher logic is currently inside MapEngine/BaseMapSwitcher. 
                         We could move state here later. For now, just show info. */}
                    <div className="p-2 bg-ink/5 rounded text-center text-xs text-ink/60">Historical</div>
                    <div className="p-2 bg-ink/5 rounded text-center text-xs text-ink/60">Satellite</div>
                </div>
            </div>
        </div>
    );
};

import React from 'react';
import { Layers } from 'lucide-react';

export type BaseMapType = 'voyager' | 'satellite' | 'terrain' | 'dark' | 'historical';

interface BaseMapSwitcherProps {
    currentMap: BaseMapType;
    onChange: (map: BaseMapType) => void;
}

export const BaseMapSwitcher: React.FC<BaseMapSwitcherProps> = ({ currentMap, onChange }) => {
    const maps: { id: BaseMapType; label: string }[] = [
        { id: 'voyager', label: 'Historical (Voyager)' },
        { id: 'satellite', label: 'Satellite (Esri)' },
        { id: 'terrain', label: 'Terrain (Topo)' },
        { id: 'dark', label: 'Dark Matter' },
    ];

    return (
        <div className="absolute top-4 right-4 z-[1000] font-sans">
            <div className="group relative">
                <button
                    className="p-3 bg-white/90 backdrop-blur rounded-lg shadow-lg border border-ink/10 hover:bg-white text-ink transition-colors"
                    aria-label="Change Map Style"
                >
                    <Layers size={20} />
                </button>

                <div className="absolute top-0 right-full mr-2 w-48 bg-white/95 backdrop-blur rounded-lg shadow-xl border border-ink/10 p-2 hidden group-hover:block transition-all">
                    <div className="bg-ink/5 text-xs font-bold uppercase tracking-wider p-2 mb-1 rounded text-ink/60">
                        Map Style
                    </div>
                    {maps.map((map) => (
                        <button
                            key={map.id}
                            onClick={() => onChange(map.id)}
                            className={`w-full text-left px-3 py-2 rounded text-sm transition-colors ${currentMap === map.id
                                ? 'bg-ink text-parchment font-medium'
                                : 'hover:bg-ink/5 text-ink'
                                }`}
                        >
                            {map.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};

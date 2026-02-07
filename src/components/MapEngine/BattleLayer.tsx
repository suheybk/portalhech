import React from 'react';
import { Marker, Popup, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import { useStore } from '../../store/useStore';
import { battlesData } from '../../data/battles';
import { WikiCard } from './WikiCard';
import { Sword } from 'lucide-react';
import { renderToString } from 'react-dom/server';

// Custom Icon for Battles
const createBattleIcon = (color: string) => {
    // We can use L.divIcon to render Lucide icons or SVG
    return L.divIcon({
        className: 'custom-battle-icon',
        html: `<div style="color: ${color}; filter: drop-shadow(0px 2px 2px rgba(0,0,0,0.5)); transform: scale(1.5);">
                 ${renderToString(<Sword size={24} />)}
               </div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12]
    });
};

export const BattleLayer: React.FC = () => {
    const { currentYear, visibleLayers } = useStore();

    if (!visibleLayers.includes('military')) return null;

    // Filter battles relative to current year with a simple range visibility (e.g., visible for 5 years after event)
    const activeBattles = battlesData.features.filter(f => {
        const battleYear = f.properties?.year;
        // Show if event happened in the past 50 years (history context) or exact year?
        // Let's show "Major Battles" as permanent markers if within a broad era, 
        // or fade them out. For "PortalHech", let's keep them persistent for the era (-50 to +10 years relative to current)
        return battleYear <= currentYear && battleYear >= currentYear - 100;
    });

    return (
        <>
            {activeBattles.map(feature => {
                const { id, name, year, victor, details, wiki } = feature.properties || {};
                const [lng, lat] = feature.geometry.type === 'Point' ? feature.geometry.coordinates : [0, 0];

                return (
                    <Marker
                        key={id}
                        position={[lat, lng]}
                        icon={createBattleIcon(victor.includes('Seljuk') ? '#10b981' : '#ef4444')}
                    >
                        <Popup className="battle-popup">
                            <div className="min-w-[250px]">
                                <div className="flex items-center gap-2 mb-2 border-b border-ink/10 pb-1">
                                    <Sword size={16} className="text-red-800" />
                                    <h3 className="font-serif font-bold text-ink">{name} ({year})</h3>
                                </div>
                                <p className="text-xs text-ink/80 mb-2">{details}</p>
                                <div className="text-xs font-bold text-ink/60 mb-2">Victor: {victor}</div>
                                {wiki && <WikiCard query={name} />}
                            </div>
                        </Popup>
                        <Tooltip direction="top" offset={[0, -10]}>{name} ({year})</Tooltip>
                    </Marker>
                );
            })}
        </>
    );
};

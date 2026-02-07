import React, { useEffect, useState } from 'react';
import { Marker, Popup, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import { useStore } from '../../store/useStore';
import { fetchBattlesByYearRange } from '../../services/wikidataService';
import { renderToString } from 'react-dom/server';
import { Globe } from 'lucide-react';
import { WikiCard } from './WikiCard';

// Reusing battle icon style but maybe purple for "Live Data" to distinguish
const createWikidataIcon = () => {
    return L.divIcon({
        className: 'custom-wiki-icon',
        html: `<div style="color: #9333ea; filter: drop-shadow(0px 2px 2px rgba(0,0,0,0.5)); transform: scale(1.2);">
                 ${renderToString(<Globe size={20} />)}
               </div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
    });
};

export const WikidataLayer: React.FC = () => {
    const { currentYear, visibleLayers } = useStore();
    const [items, setItems] = useState<any[]>([]);

    // Only fetch if "wikidata" layer is enabled (we need to add this to store or just assume always on for demo)
    // For now, let's assume it's part of 'layers' check or a new 'live' toggle.
    // We will hook it into 'military' for battles for simplicity in Phase 2.

    useEffect(() => {
        if (!visibleLayers.includes('wikidata')) return;

        let mounted = true;

        const timer = setTimeout(() => {
            fetchBattlesByYearRange(currentYear, 10).then(results => { // +/- 10 years
                if (mounted) {
                    setItems(results);
                }
            });
        }, 1000); // 1s debounce to avoid spamming API while sliding

        return () => {
            mounted = false;
            clearTimeout(timer);
        };
    }, [currentYear, visibleLayers]);

    if (!visibleLayers.includes('wikidata')) return null;

    return (
        <>
            {items.map((item) => (
                <Marker
                    key={item.id}
                    position={[item.lat, item.lng]}
                    icon={createWikidataIcon()}
                >
                    <Popup className="wiki-popup">
                        <div className="min-w-[200px]">
                            <div className="flex items-center gap-2 mb-2 border-b border-ink/10 pb-1">
                                <Globe size={14} className="text-purple-600" />
                                <h3 className="font-serif font-bold text-ink text-sm">{item.label}</h3>
                            </div>
                            <p className="text-xs text-ink/60 mb-2">{item.description}</p>
                            <div className="text-[10px] bg-purple-100 text-purple-800 px-1 rounded w-fit mb-2">
                                Wikidata Live ({item.year})
                            </div>
                            <WikiCard query={item.label} lang="tr" />
                        </div>
                    </Popup>
                    <Tooltip direction="top" offset={[0, -10]}>
                        {item.label} ({item.year})
                    </Tooltip>
                </Marker>
            ))}
        </>
    );
};

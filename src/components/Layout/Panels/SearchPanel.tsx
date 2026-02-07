import React, { useState, useMemo } from 'react';
import { Search, MapPin, X } from 'lucide-react';
import { useStore } from '../../../store/useStore';
import { seljukBorders1091 } from '../../../data/borders';
import { gazaliJourney } from '../../../data/gazali-journey';

interface SearchResult {
    id: string;
    label: string;
    subLabel: string;
    type: 'place' | 'person' | 'event';
    year: number;
    coordinates?: [number, number]; // Lat, Lng
}

export const SearchPanel: React.FC = () => {
    const [query, setQuery] = useState('');
    const { setYear } = useStore();
    // In a real app, this would use the map instance to flyTo. 
    // For now, we'll set year and maybe use a future global 'flyTo' state or similar.

    const allData = useMemo(() => {
        const results: SearchResult[] = [];

        // 1. Index Places from Gazali (It is a simple array, not GeoJSON)
        gazaliJourney.forEach(stop => {
            results.push({
                id: stop.id,
                label: stop.city,
                subLabel: `Gazali Journey ${stop.yearStart}`,
                type: 'place',
                year: stop.yearStart,
                coordinates: [stop.coordinates.lat, stop.coordinates.lng]
            });
        });

        // 2. Index Empires
        seljukBorders1091.features.forEach(f => {
            if (!f.properties) return;
            results.push({
                id: f.properties.id || 'unknown',
                label: f.properties.name || 'Unknown',
                subLabel: f.properties.ruler || 'Empire',
                type: 'place',
                year: 1091,
                // Center point approx for flyTo
                coordinates: [35, 50]
            });
        });

        // 3. Static important places (Hardcoded for "Global Search" feel)
        results.push({ id: 'bagdad', label: 'Baghdad', subLabel: 'Capital of Caliphate', type: 'place', year: 1091, coordinates: [33.3, 44.4] });
        results.push({ id: 'jerusalem', label: 'Jerusalem', subLabel: 'Holy City', type: 'place', year: 1095, coordinates: [31.7, 35.2] });
        results.push({ id: 'manzikert', label: 'Battle of Manzikert', subLabel: '1071 Victory', type: 'event', year: 1071, coordinates: [39.1, 42.5] });

        return results;
    }, []);

    const filteredResults = useMemo(() => {
        if (!query || query.length < 2) return [];
        const lower = query.toLowerCase();
        return allData.filter(item =>
            item.label.toLowerCase().includes(lower) ||
            item.subLabel.toLowerCase().includes(lower)
        );
    }, [query, allData]);

    const handleSelect = (item: SearchResult) => {
        if (item.year) setYear(item.year);
        // Here we could trigger a map flyTo if we had access to the map instance context.
        // For Phase 1, setting the year and acknowledging the search is a good start.
        console.log('Flying to', item.label, item.coordinates);
    };

    return (
        <div className="p-4 space-y-4">
            <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40 w-4 h-4" />
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search entities, events..."
                    className="w-full pl-9 pr-4 py-2 bg-white/50 border border-ink/20 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-gold"
                    autoFocus
                />
                {query && (
                    <button
                        onClick={() => setQuery('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-ink/40 hover:text-ink"
                    >
                        <X size={14} />
                    </button>
                )}
            </div>

            <div className="space-y-2 max-h-[60vh] overflow-y-auto">
                {filteredResults.length === 0 && query.length > 1 && (
                    <p className="text-center text-xs text-ink/40 py-4">No results found for "{query}"</p>
                )}

                {filteredResults.map(item => (
                    <button
                        key={item.id}
                        onClick={() => handleSelect(item)}
                        className="w-full text-left p-2 rounded hover:bg-ink/5 transition-colors flex items-start gap-3 group"
                    >
                        <div className="mt-1 p-1.5 bg-white rounded-full border border-ink/10 text-ink/40 group-hover:text-gold group-hover:border-gold transition-colors">
                            <MapPin size={14} />
                        </div>
                        <div>
                            <div className="font-bold text-sm text-ink">{item.label}</div>
                            <div className="text-xs text-ink/50">{item.subLabel} • {item.year}</div>
                        </div>
                    </button>
                ))}
            </div>
        </div>
    );
};

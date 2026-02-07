import React from 'react';
import { GeoJSON } from 'react-leaflet';
import { useStore } from '../../store/useStore';
import { seljukBorders1091 } from '../../data/borders';
import { EntityPopup } from '../MapEngine/EntityPopup';
import { BattleLayer } from '../MapEngine/BattleLayer';
import { WikidataLayer } from '../MapEngine/WikidataLayer';
import { UserJourneyLayer } from '../MapEngine/UserJourneyLayer';
import { renderToString } from 'react-dom/server';
import L from 'leaflet';

export const LayerManager: React.FC = () => {
    const { currentYear, visibleLayers } = useStore();

    // Style function
    const style = (feature: any) => {
        return {
            fillColor: feature.properties.color,
            weight: 2,
            opacity: 1,
            color: '#FFD700', // Gold border as requested
            dashArray: '3',
            fillOpacity: 0.4
        };
    };

    const onEachFeature = (feature: any, layer: L.Layer) => {
        // Bind the React component as a static HTML popup
        // Note: Leaflet popups are HTML strings usually. We use renderToString for simple static, 
        // or a portal for interactive. For this prompt, let's use a simpler formatting or renderToString method.
        // However, react-leaflet uses <Popup> children for interactive components. 
        // BUT GeoJSON layer handles features automatically.
        // To use React components inside GeoJSON popups is tricky. 
        // Better strategy: Use local state to track "selected feature" and render a separate <Popup> component at its center,
        // OR manual binding. Let's use manual binding with renderToString for reliable "rich content" in standard Leaflet popups.

        // Actually, simpler approach for this task:
        // Just bind a simple tooltip and use the Sidebar for details? 
        // No, user requested "Map Popup".

        const popupContent = renderToString(
            <EntityPopup entity={feature.properties} year={currentYear} />
        );
        layer.bindPopup(popupContent, { minWidth: 300 });

        layer.on({
            mouseover: (e) => {
                const target = e.target;
                target.setStyle({ weight: 4, fillOpacity: 0.6 });
                target.bringToFront();
            },
            mouseout: (e) => {
                const target = e.target;
                target.setStyle({ weight: 2, fillOpacity: 0.4 });
            }
        });
    };

    return (
        <>
            {visibleLayers.includes('political') && (
                <GeoJSON
                    key="borders-main"
                    data={seljukBorders1091 as any}
                    style={style}
                    onEachFeature={onEachFeature}
                />
            )}

            {/* Other layers (Military, Trade) placeholders */}
            <BattleLayer />
            <WikidataLayer />
            <UserJourneyLayer />
        </>
    );
};

import React, { useState } from 'react';
import { MapContainer, TileLayer, ScaleControl, ZoomControl } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { BaseMapSwitcher, BaseMapType } from './BaseMapSwitcher';
import { MapClickHandler } from './MapClickHandler';

// Tile Layer URLs
const TILE_LAYERS: Record<BaseMapType, string> = {
    voyager: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    terrain: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png',
    dark: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png',
    historical: 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png' // Uses light base + CSS filter
};

const ATTRIBUTIONS: Record<BaseMapType, string> = {
    voyager: '&copy; <a href="https://carto.com/">CARTO</a>',
    satellite: '&copy; Esri',
    terrain: '&copy; OpenTopoMap',
    dark: '&copy; <a href="https://carto.com/">CARTO</a>',
    historical: '&copy; <a href="https://carto.com/">CARTO</a>'
};

interface MapEngineProps {
    children?: React.ReactNode;
}

export const MapEngine: React.FC<MapEngineProps> = ({ children }) => {
    const [baseMap, setBaseMap] = useState<BaseMapType>('voyager');

    return (
        <div className="relative w-full h-full">
            <MapContainer
                center={[33.3152, 44.3661]} // Default center (Baghdad)
                zoom={5}
                className="w-full h-full bg-parchment"
                zoomControl={false}
                minZoom={3}
            >
                <TileLayer
                    attribution={ATTRIBUTIONS[baseMap]}
                    url={TILE_LAYERS[baseMap]}
                    maxZoom={18}
                    className={baseMap === 'historical' ? 'sepia-[.5] contrast-[1.1] brightness-[0.9] hue-rotate-[-10deg]' : ''}
                />

                <ZoomControl position="bottomright" />
                <ScaleControl position="bottomleft" imperial={false} />

                {/* Custom Controls */}
                <BaseMapSwitcher currentMap={baseMap} onChange={setBaseMap} />

                {/* Render Children (Layers, Overlays) */}
                {children}

                {/* Event Handlers */}
                <MapClickHandler />
            </MapContainer>
        </div>
    );
};

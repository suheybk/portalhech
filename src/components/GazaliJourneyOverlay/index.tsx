import { useState, useEffect } from 'react';
import { Polyline, useMap } from 'react-leaflet';
import { useStore } from '../../store/useStore';
import { JourneyStop } from '../../types/journey';
import { gazaliJourney } from '../../data/gazali-journey';
import { JourneyMarker } from './JourneyMarker';
import { DetailPanel } from './DetailPanel';

// Helper component to fit bounds when journey loads
const BoundsFitter = ({ stops }: { stops: JourneyStop[] }) => {
    const map = useMap();
    useEffect(() => {
        if (stops.length > 0) {
            const bounds = stops.map(s => [s.coordinates.lat, s.coordinates.lng] as [number, number]);
            // Only fit bounds if they are valid and changed
            map.fitBounds(bounds, { padding: [50, 50], animate: true });
        }
    }, [map, stops]);
    return null;
};

export const GazaliJourneyOverlay: React.FC = () => {
    const [selectedStop, setSelectedStop] = useState<JourneyStop | null>(null);
    const { currentYear } = useStore();

    const visibleStops = gazaliJourney.filter(stop => stop.yearStart <= currentYear);

    const pathCoordinates = visibleStops.map(stop => [
        stop.coordinates.lat,
        stop.coordinates.lng
    ] as [number, number]);

    return (
        <>
            {/* Visual connection for the journey */}
            <Polyline
                positions={pathCoordinates}
                pathOptions={{
                    color: '#d4af37', // Gold color
                    weight: 3,
                    dashArray: '10, 10',
                    opacity: 0.7
                }}
            />

            {/* Markers for each stop */}
            {visibleStops.map((stop) => (
                <JourneyMarker
                    key={stop.id}
                    stop={stop}
                    isSelected={selectedStop?.id === stop.id}
                    onClick={setSelectedStop}
                />
            ))}

            {/* Auto-fit map to show full journey */}
            <BoundsFitter stops={visibleStops} />

            {/* Detail Panel for selected stop */}
            <DetailPanel
                stop={selectedStop}
                onClose={() => setSelectedStop(null)}
            />
        </>
    );
};

import React from 'react';
import { Marker, Popup, Polyline, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import { useStore } from '../../store/useStore';

const createStopIcon = (index: number) => {
    return L.divIcon({
        className: 'custom-stop-icon',
        html: `<div style="background-color: #f59e0b; color: white; width: 20px; height: 20px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 10px; font-weight: bold; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">
                 ${index + 1}
               </div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10]
    });
};

export const UserJourneyLayer: React.FC = () => {
    const { userJourneys, currentEditingJourney, isEditingJourney, currentYear } = useStore();

    // If editing, show the current editing journey only (or maybe all? let's focus on the one being edited)
    // If not editing, show all active user journeys? Or maybe just selected ones.
    // For MVP, let's show ALL user journeys in a lighter style, and the editing one in bold.

    const journeysToRender = isEditingJourney && currentEditingJourney
        ? [currentEditingJourney]
        : userJourneys;

    return (
        <>
            {journeysToRender.map(journey => {
                const positions = journey.stops.map(s => [s.coordinates.lat, s.coordinates.lng] as [number, number]);
                const isEditing = isEditingJourney && currentEditingJourney?.id === journey.id;

                return (
                    <React.Fragment key={journey.id}>
                        {/* Route Line */}
                        {positions.length > 1 && (
                            <Polyline
                                positions={positions}
                                pathOptions={{
                                    color: isEditing ? '#f59e0b' : '#9ca3af',
                                    weight: isEditing ? 4 : 2,
                                    dashArray: isEditing ? 'none' : '5, 10',
                                    opacity: 0.8
                                }}
                            />
                        )}

                        {/* Stops */}
                        {journey.stops.map((stop, index) => (
                            <Marker
                                key={stop.id}
                                position={[stop.coordinates.lat, stop.coordinates.lng]}
                                icon={createStopIcon(index)}
                                opacity={isEditing || stop.year <= currentYear ? 1 : 0.5} // Fade future stops if playing back
                            >
                                <Popup>
                                    <div className="min-w-[150px]">
                                        <h4 className="font-bold text-sm">{stop.title}</h4>
                                        <div className="text-xs text-ink/60 mb-1">{stop.year}</div>
                                        <p className="text-xs">{stop.description}</p>
                                    </div>
                                </Popup>
                                <Tooltip direction="top" offset={[0, -10]}>{stop.title}</Tooltip>
                            </Marker>
                        ))}
                    </React.Fragment>
                );
            })}
        </>
    );
};

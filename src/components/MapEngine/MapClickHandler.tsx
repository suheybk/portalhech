import React from 'react';
import { useMapEvents } from 'react-leaflet';
import { useStore } from '../../store/useStore';

export const MapClickHandler: React.FC = () => {
    const { isEditingJourney, currentYear, addJourneyStop } = useStore();

    useMapEvents({
        click(e) {
            if (!isEditingJourney) return;

            // Add a new stop at the clicked location
            const newStop = {
                id: crypto.randomUUID(),
                title: `Stop at ${currentYear}`,
                year: currentYear,
                description: 'Enter description in editor...',
                coordinates: {
                    lat: e.latlng.lat,
                    lng: e.latlng.lng
                }
            };

            addJourneyStop(newStop);

            // Optional: Visual feedback or small popup toast could be added here
        }
    });

    return null;
};

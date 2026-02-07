import { Marker, Popup } from 'react-leaflet';
import { divIcon } from 'leaflet';
import { JourneyStop } from '../../types/journey';

const createCustomIcon = (phase: string, isSelected?: boolean) => {
    const colorMap: Record<string, string> = {
        crisis: '#ef4444', // red
        seclusion: '#8b5cf6', // violet
        writing: '#f59e0b', // amber
        teaching: '#10b981', // emerald
        pilgrimage: '#3b82f6', // blue
    };

    const color = colorMap[phase] || '#2a2a2a';

    return divIcon({
        className: 'custom-marker',
        html: `<div style="
      background-color: ${color};
      width: 24px;
      height: 24px;
      border-radius: 50%;
      border: 3px solid ${isSelected ? '#d4af37' : 'white'};
      transform: ${isSelected ? 'scale(1.2)' : 'scale(1)'};
      transition: all 0.3s ease;
      box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1);
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
    ">
      <div style="
        position: absolute;
        width: 100%;
        height: 100%;
        border-radius: 50%;
        background-color: ${color};
        opacity: 0.5;
        animation: ping 1.5s cubic-bezier(0, 0, 0.2, 1) infinite;
      "></div>
    </div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
        popupAnchor: [0, -12]
    });
};

interface JourneyMarkerProps {
    stop: JourneyStop;
    onClick: (stop: JourneyStop) => void;
    isSelected?: boolean;
}

export const JourneyMarker: React.FC<JourneyMarkerProps> = ({ stop, onClick, isSelected }) => {
    return (
        <Marker
            position={[stop.coordinates.lat, stop.coordinates.lng]}
            icon={createCustomIcon(stop.phase, isSelected)}
            eventHandlers={{
                click: () => onClick(stop)
            }}
        >
            <Popup closeButton={false} offset={[0, -10]} className="font-serif">
                <div className="text-center p-2">
                    <h3 className="font-bold text-lg text-ink">{stop.city}</h3>
                    <p className="text-gray-600 italic text-sm">{stop.yearStart} - {stop.yearEnd}</p>
                    <div className="mt-1 flex gap-1 justify-center flex-wrap">
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-parchment border border-gold uppercase tracking-wider">
                            {stop.phase}
                        </span>
                    </div>
                </div>
            </Popup>
        </Marker>
    );
};

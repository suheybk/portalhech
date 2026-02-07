import { CircleMarker, Popup, Tooltip } from 'react-leaflet';
import { boluHistory } from '../../data/bolu-history';
import { useStore } from '../../store/useStore';

export const BoluLayer: React.FC = () => {
    const { currentYear, visibleLayers } = useStore();

    const activeEvents = boluHistory.filter(event => event.year <= currentYear);

    if (!visibleLayers.includes('cities')) return null;

    return (
        <>
            {activeEvents.map(event => (
                <CircleMarker
                    key={event.id}
                    center={[event.location.lat, event.location.lng]}
                    radius={8}
                    pathOptions={{
                        color: event.type === 'military' ? '#ef4444' : '#10b981',
                        fillColor: event.type === 'military' ? '#ef4444' : '#10b981',
                        fillOpacity: 0.6
                    }}
                >
                    <Popup>
                        <div className="text-center font-serif">
                            <h4 className="font-bold">{event.title}</h4>
                            <p className="text-xs">{event.year}</p>
                            <p className="text-sm mt-1">{event.description}</p>
                        </div>
                    </Popup>
                    <Tooltip direction="top" offset={[0, -10]} opacity={0.8}>
                        {event.title}
                    </Tooltip>
                </CircleMarker>
            ))}
        </>
    );
};

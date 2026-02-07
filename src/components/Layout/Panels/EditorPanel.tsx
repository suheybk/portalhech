import React, { useState } from 'react';
import { useStore } from '../../../store/useStore';
import { Plus, Save, Trash2, MapPin, Play, Edit2 } from 'lucide-react';

export const EditorPanel: React.FC = () => {
    const {
        userJourneys,
        isEditingJourney,
        currentEditingJourney,
        startEditing,
        stopEditing,
        deleteJourney,
        updateJourneyMetadata,
        removeJourneyStop,
        setYear
    } = useStore();

    const [isConfirmingDelete, setIsConfirmingDelete] = useState<string | null>(null);

    // If not editing, show list of journeys
    if (!isEditingJourney) {
        return (
            <div className="p-4">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-serif font-bold text-ink">My Journeys</h2>
                    <button
                        onClick={() => startEditing()}
                        className="p-2 bg-gold text-white rounded-full hover:bg-gold/80 transition-colors shadow-sm"
                        title="Create New Journey"
                    >
                        <Plus size={18} />
                    </button>
                </div>

                <div className="space-y-3">
                    {userJourneys.length === 0 && (
                        <div className="text-center p-6 text-ink/40 text-sm border-2 border-dashed border-ink/10 rounded-lg">
                            No journeys yet.<br />Click + to create one.
                        </div>
                    )}

                    {userJourneys.map(journey => (
                        <div key={journey.id} className="bg-white border border-ink/10 rounded-lg p-3 hover:shadow-md transition-shadow group relative">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold text-ink">{journey.title}</h3>
                                    <p className="text-xs text-ink/60 line-clamp-2">{journey.description || 'No description'}</p>
                                    <div className="mt-2 text-[10px] text-ink/40 font-mono">
                                        {journey.stops.length} stops • {journey.stops.length > 0 ? `${journey.stops[0].year} - ${journey.stops[journey.stops.length - 1].year}` : 'No dates'}
                                    </div>
                                </div>
                                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <button
                                        onClick={() => startEditing(journey)}
                                        className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"
                                    >
                                        <Edit2 size={14} />
                                    </button>
                                    <button
                                        onClick={() => setIsConfirmingDelete(journey.id)}
                                        className="p-1.5 text-red-600 hover:bg-red-50 rounded"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>

                            {isConfirmingDelete === journey.id && (
                                <div className="absolute inset-0 bg-white/95 flex flex-col items-center justify-center text-center p-2 rounded-lg">
                                    <p className="text-xs text-red-600 font-bold mb-2">Delete this journey?</p>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => { deleteJourney(journey.id); setIsConfirmingDelete(null); }}
                                            className="px-2 py-1 bg-red-600 text-white text-xs rounded"
                                        >
                                            Confirm
                                        </button>
                                        <button
                                            onClick={() => setIsConfirmingDelete(null)}
                                            className="px-2 py-1 bg-gray-200 text-ink text-xs rounded"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // Edit Mode
    return (
        <div className="p-4 flex flex-col h-full">
            <div className="flex justify-between items-center mb-4 border-b border-ink/10 pb-2">
                <input
                    type="text"
                    value={currentEditingJourney?.title || ''}
                    onChange={(e) => updateJourneyMetadata(e.target.value, currentEditingJourney?.description || '')}
                    className="font-serif font-bold text-lg bg-transparent border-none focus:outline-none w-full"
                    placeholder="Journey Title"
                />
                <button
                    onClick={stopEditing}
                    className="flex items-center gap-1 px-3 py-1 bg-green-600 text-white text-sm rounded hover:bg-green-700"
                >
                    <Save size={14} /> Save
                </button>
            </div>

            <textarea
                value={currentEditingJourney?.description || ''}
                onChange={(e) => updateJourneyMetadata(currentEditingJourney?.title || '', e.target.value)}
                className="w-full text-sm text-ink/80 bg-ink/5 p-2 rounded mb-4 resize-none h-20 focus:outline-none focus:ring-1 focus:ring-gold"
                placeholder="Describe this historical journey..."
            />

            <div className="flex-1 overflow-y-auto space-y-2">
                <div className="text-xs font-bold text-ink/40 uppercase mb-2">Timeline Stops</div>

                {currentEditingJourney?.stops.length === 0 && (
                    <div className="text-center py-8 text-ink/40 text-sm italic">
                        Click anywhere on the map to add a stop.
                    </div>
                )}

                {currentEditingJourney?.stops.map((stop, index) => (
                    <div key={stop.id} className="flex gap-3 relative group">
                        <div className="flex flex-col items-center">
                            <div className="w-6 h-6 rounded-full bg-gold/20 text-gold flex items-center justify-center text-xs font-bold border border-gold">
                                {index + 1}
                            </div>
                            {index !== (currentEditingJourney?.stops.length || 0) - 1 && (
                                <div className="w-0.5 h-full bg-ink/10 my-1"></div>
                            )}
                        </div>
                        <div className="flex-1 pb-4">
                            <div className="flex justify-between items-start">
                                <h4 className="font-bold text-sm text-ink">{stop.title}</h4>
                                <div className="flex gap-1">
                                    <span className="text-xs font-mono text-gold bg-gold/10 px-1 rounded">{stop.year}</span>
                                    <button
                                        onClick={() => removeJourneyStop(stop.id)}
                                        className="text-ink/20 hover:text-red-500 transition-colors"
                                    >
                                        <Trash2 size={12} />
                                    </button>
                                </div>
                            </div>
                            <p className="text-xs text-ink/60 mt-1">{stop.description}</p>
                            <button
                                onClick={() => setYear(stop.year)}
                                className="mt-2 text-[10px] text-blue-600 flex items-center gap-1 hover:underline"
                            >
                                <Play size={8} /> Jump to Year
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-4 pt-4 border-t border-ink/10 text-center">
                <p className="text-xs text-ink/50 flex items-center justify-center gap-2">
                    <MapPin size={12} className="text-gold animate-bounce" />
                    Click map to add a stop at <b>Current Year</b>
                </p>
            </div>
        </div>
    );
};

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type RegionType = 'global' | 'middle-east' | 'bolu' | 'custom';// Types
export type LayerType = 'political' | 'military' | 'cultural' | 'trade' | 'cities' | 'religious' | 'gazali-journey' | 'wikidata';
export type PlaybackSpeed = 1 | 2 | 5;

export interface Bookmark {
    id: string;
    year: number;
    label: string;
    region: RegionType;
    coordinates: { lat: number; lng: number; zoom: number };
}

interface UserPreferences {
    theme: 'light' | 'dark' | 'system';
    showTooltips: boolean;
    language: 'en' | 'tr' | 'ar';
}

interface AppState {
    // Timeline State
    currentYear: number;
    yearStart: number;
    yearEnd: number;
    isPlaying: boolean;
    playbackSpeed: PlaybackSpeed;

    // Map State
    activeRegion: RegionType;
    visibleLayers: LayerType[];
    selectedEntityId: string | null;

    // User Data
    bookmarks: Bookmark[];
    preferences: UserPreferences;

    // Story Builder State
    userJourneys: UserJourney[];
    isEditingJourney: boolean;
    currentEditingJourney: UserJourney | null;

    // Actions
    setYear: (year: number | ((prev: number) => number)) => void;
    togglePlay: () => void;
    setPlaybackSpeed: (speed: PlaybackSpeed) => void;
    setRegion: (region: RegionType) => void;
    toggleLayer: (layer: LayerType) => void;
    selectEntity: (entityId: string | null) => void;
    addBookmark: (bookmark: Bookmark) => void;
    removeBookmark: (id: string) => void;
    setPreference: (key: keyof UserPreferences, value: any) => void;

    // Story Builder Actions
    startEditing: (journey?: UserJourney) => void;
    stopEditing: () => void;
    updateJourneyMetadata: (title: string, desc: string) => void;
    addJourneyStop: (stop: JourneyStop) => void;
    removeJourneyStop: (stopId: string) => void;
    deleteJourney: (journeyId: string) => void;
}

export interface JourneyStop {
    id: string;
    title: string;
    year: number;
    description: string;
    coordinates: { lat: number; lng: number };
}

export interface UserJourney {
    id: string;
    title: string;
    description: string;
    stops: JourneyStop[];
}

export const useStore = create<AppState>()(
    persist(
        (set, get) => ({
            // Initial State
            currentYear: 1091, // Gazali's journey start approximate
            yearStart: 1050,
            yearEnd: 1111,
            isPlaying: false,
            playbackSpeed: 1,

            activeRegion: 'middle-east',
            visibleLayers: ['political', 'cities', 'gazali-journey'],
            selectedEntityId: null,

            bookmarks: [],
            preferences: {
                theme: 'system',
                showTooltips: true,
                language: 'en',
            },

            // Story Builder Initial State
            userJourneys: [],
            isEditingJourney: false,
            currentEditingJourney: null,

            // Actions
            setYear: (yearOrFn) => set((state) => {
                const newYear = typeof yearOrFn === 'function' ? yearOrFn(state.currentYear) : yearOrFn;
                return { currentYear: Math.max(state.yearStart, Math.min(newYear, state.yearEnd)) };
            }),

            togglePlay: () => set((state) => ({ isPlaying: !state.isPlaying })),

            setPlaybackSpeed: (speed) => set({ playbackSpeed: speed }),

            setRegion: (region) => set({ activeRegion: region }),

            toggleLayer: (layer) => set((state) => {
                const isVisible = state.visibleLayers.includes(layer);
                return {
                    visibleLayers: isVisible
                        ? state.visibleLayers.filter(l => l !== layer)
                        : [...state.visibleLayers, layer]
                };
            }),

            selectEntity: (entityId) => set({ selectedEntityId: entityId }),

            addBookmark: (bookmark) => set((state) => ({
                bookmarks: [...state.bookmarks, bookmark]
            })),

            removeBookmark: (id) => set((state) => ({
                bookmarks: state.bookmarks.filter(b => b.id !== id)
            })),

            setPreference: (key, value) => set((state) => ({
                preferences: { ...state.preferences, [key]: value }
            })),

            // Story Builder Actions Implementation
            startEditing: (journey) => set({
                isEditingJourney: true,
                currentEditingJourney: journey || {
                    id: crypto.randomUUID(),
                    title: 'New Journey',
                    description: '',
                    stops: []
                }
            }),

            stopEditing: () => {
                const state = get();
                if (state.currentEditingJourney) {
                    // Check if updating existing or adding new
                    const exists = state.userJourneys.find(j => j.id === state.currentEditingJourney?.id);
                    const updatedJourneys = exists
                        ? state.userJourneys.map(j => j.id === state.currentEditingJourney?.id ? state.currentEditingJourney! : j)
                        : [...state.userJourneys, state.currentEditingJourney];

                    set({
                        userJourneys: updatedJourneys,
                        isEditingJourney: false,
                        currentEditingJourney: null
                    });
                } else {
                    set({ isEditingJourney: false });
                }
            },

            updateJourneyMetadata: (title, desc) => set((state) => ({
                currentEditingJourney: state.currentEditingJourney
                    ? { ...state.currentEditingJourney, title, description: desc }
                    : null
            })),

            addJourneyStop: (stop) => set((state) => ({
                currentEditingJourney: state.currentEditingJourney
                    ? { ...state.currentEditingJourney, stops: [...state.currentEditingJourney.stops, stop].sort((a, b) => a.year - b.year) }
                    : null
            })),

            removeJourneyStop: (stopId) => set((state) => ({
                currentEditingJourney: state.currentEditingJourney
                    ? { ...state.currentEditingJourney, stops: state.currentEditingJourney.stops.filter(s => s.id !== stopId) }
                    : null
            })),

            deleteJourney: (journeyId) => set((state) => ({
                userJourneys: state.userJourneys.filter(j => j.id !== journeyId)
            })),
        }),
        {
            name: 'portal-hech-storage',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                bookmarks: state.bookmarks,
                preferences: state.preferences,
                userJourneys: state.userJourneys, // Persist user journeys
            }),
        }
    )
);

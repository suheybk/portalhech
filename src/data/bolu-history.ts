import { Coordinates } from '../types/journey';

export interface BoluEvent {
    id: string;
    year: number;
    type: 'political' | 'military' | 'cultural' | 'religious';
    title: string;
    description: string;
    location: Coordinates;
}

export const boluHistory: BoluEvent[] = [
    {
        id: 'bolu-1',
        year: 1050,
        type: 'political',
        title: 'Byzantine Control (Claudiopolis)',
        description: 'Bolu is under Byzantine rule, known as Claudiopolis, serving as a key military station.',
        location: { lat: 40.7325, lng: 31.5830 } // Bolu center approx
    },
    {
        id: 'bolu-2',
        year: 1074,
        type: 'military',
        title: 'Turkmen Raids',
        description: 'Following Manzikert (1071), Turkmen raiders begin penetrating the region.',
        location: { lat: 40.65, lng: 31.7 }
    },
    {
        id: 'bolu-3',
        year: 1085,
        type: 'political',
        title: 'Danishmend Nfluence',
        description: 'Early signs of Danishmend expansion towards the region.',
        location: { lat: 40.8, lng: 31.9 }
    },
    {
        id: 'bolu-4',
        year: 1097,
        type: 'military',
        title: 'First Crusade Crossing',
        description: 'Crusader armies pass near the region after the Siege of Nicaea, moving towards Dorylaeum.',
        location: { lat: 40.4, lng: 30.5 } // West of Bolu
    },
    {
        id: 'bolu-5',
        year: 1105,
        type: 'cultural',
        title: 'Turkification Begins',
        description: 'Settlement of Oghuz tribes (Çepni, Kayı) in the highlands (yaylas).',
        location: { lat: 40.9, lng: 31.6 }
    }
];

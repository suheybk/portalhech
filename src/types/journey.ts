export type JourneyPhase = 'crisis' | 'seclusion' | 'writing' | 'teaching' | 'pilgrimage';

export interface Coordinates {
    lat: number;
    lng: number;
}

export interface Work {
    title: string;
    titleAr: string;
    description: string;
}

export interface JourneyStop {
    id: string;
    city: string;
    cityAr: string;
    coordinates: Coordinates;
    yearStart: number;
    yearEnd: number;
    phase: JourneyPhase;
    description: string;
    descriptionAr: string;
    works: Work[];
    activities: string[];
    activitiesAr: string[];
}

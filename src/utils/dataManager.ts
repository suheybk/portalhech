import { RegionType } from '../store/useStore';

export interface HistoricalFeatureProperties {
    entityName: string;
    nameAr?: string;
    capital?: string;
    ruler?: string;
    color: string;
    category: 'empire' | 'kingdom' | 'caliphate' | 'state' | 'tribe';
    religion?: string;
    population?: string;
    yearStart: number;
    yearEnd: number;
}

export interface HistoricalFeature extends GeoJSON.Feature<GeoJSON.Polygon | GeoJSON.MultiPolygon, HistoricalFeatureProperties> { }

export interface HistoricalCollection extends GeoJSON.FeatureCollection<GeoJSON.Polygon | GeoJSON.MultiPolygon, HistoricalFeatureProperties> {
    metadata: {
        period: string;
        yearStart: number;
        yearEnd: number;
        region: string;
    };
}

// In-memory cache for loaded data
const dataCache: Record<string, HistoricalCollection> = {};

// Mock function to simulate fetching data (replace with actual API/File fetch)
const fetchGeoJSON = async (period: string, region: string): Promise<HistoricalCollection> => {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Return mock data for now - efficiently we would load from /public or /src/data
    // but for the demo we construct it here or load from a file if it exists.
    // Let's return a simple mock structure for testing.

    if (period === 'gazali-era' && region === 'middle-east') {
        return {
            type: "FeatureCollection",
            metadata: { period: "gazali-era", yearStart: 1050, yearEnd: 1111, region: "middle-east" },
            features: [
                {
                    type: "Feature",
                    properties: {
                        entityName: "Great Seljuk Empire",
                        nameAr: "الدولة السلجوقية الكبرى",
                        capital: "Isfahan",
                        ruler: "Sultan Malik Shah I",
                        color: "#4169E1",
                        category: "empire",
                        religion: "Islam-Sunni",
                        yearStart: 1037,
                        yearEnd: 1194
                    },
                    geometry: {
                        type: "Polygon",
                        // Rough simplified coordinates for Seljuk Empire bounds
                        coordinates: [[
                            [30, 30], [50, 30], [60, 40], [40, 45], [30, 30] // Very rough triangle
                        ]]
                    }
                }
            ]
        } as HistoricalCollection;
    }

    return { type: "FeatureCollection", metadata: { period, yearStart: 0, yearEnd: 0, region }, features: [] };
};

export const dataManager = {
    loadData: async (year: number, region: RegionType): Promise<HistoricalFeature[]> => {
        // Determine period based on year
        const period = 'gazali-era'; // Logic to map year -> period slug
        const cacheKey = `${period}-${region}`;

        if (dataCache[cacheKey]) {
            return dataCache[cacheKey].features.filter(f =>
                f.properties.yearStart <= year && f.properties.yearEnd >= year
            );
        }

        try {
            const data = await fetchGeoJSON(period, region);
            dataCache[cacheKey] = data;
            return data.features.filter(f =>
                f.properties.yearStart <= year && f.properties.yearEnd >= year
            );
        } catch (error) {
            console.error("Failed to load historical data", error);
            return [];
        }
    },

    preloadPeriod: (period: string, region: RegionType) => {
        fetchGeoJSON(period, region).then(data => {
            dataCache[`${period}-${region}`] = data;
        });
    }
};

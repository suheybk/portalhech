import { FeatureCollection } from 'geojson';

export const battlesData: FeatureCollection = {
    type: "FeatureCollection",
    features: [
        {
            type: "Feature",
            properties: {
                id: "manzikert-1071",
                name: "Battle of Manzikert",
                date: 1071,
                year: 1071,
                victor: "Seljuk Empire",
                details: "Decisive defeat of the Byzantine Army by Sultan Alp Arslan.",
                wiki: "Battle_of_Manzikert"
            },
            geometry: {
                type: "Point",
                coordinates: [42.5333, 39.1500] // Near Malazgirt
            }
        },
        {
            type: "Feature",
            properties: {
                id: "dandanaqan-1040",
                name: "Battle of Dandanaqan",
                date: 1040,
                year: 1040,
                victor: "Seljuk Empire",
                details: "Establishment of Seljuk dominance over the Ghaznavids.",
                wiki: "Battle_of_Dandanaqan"
            },
            geometry: {
                type: "Point",
                coordinates: [61.4, 37.4] // Merv region
            }
        },
        {
            type: "Feature",
            properties: {
                id: "jerusalem-siege-1099",
                name: "Siege of Jerusalem",
                date: 1099,
                year: 1099,
                victor: "Crusaders",
                details: "Capture of Jerusalem by the First Crusade.",
                wiki: "Siege_of_Jerusalem_(1099)"
            },
            geometry: {
                type: "Point",
                coordinates: [35.2137, 31.7683]
            }
        }
    ]
};

import { FeatureCollection } from 'geojson';

export const seljukBorders1091: FeatureCollection = {
    type: "FeatureCollection",
    features: [
        {
            type: "Feature",
            properties: {
                id: "seljuk-great",
                name: "Great Seljuk Empire",
                nameAr: "الدولة السلجوقية الكبرى",
                ruler: "Sultan Berkiyaruk",
                capital: "Isfahan",
                area: 3900000,
                population: 15,
                foundedYear: 1037,
                endYear: 1194,
                color: "#4169E1",
                religion: "Islam (Sunni)",
                language: "Persian, Arabic, Turkish",
                currency: "Dinar",

                military: {
                    land: 9,
                    naval: 4,
                    tech: 7
                },

                events: [
                    { year: 1091, icon: "⚠️", description: "Sultan Malik Shah dead; succession crisis." },
                    { year: 1091, icon: "👨‍🏫", description: "Gazali at Nizamiye Madrasa." }
                ],

                notableFigures: [
                    { name: "Imam Gazali", role: "Polymath", avatar: "", activeYears: [1091, 1095] },
                    { name: "Nizam al-Mulk", role: "Vizier", avatar: "", activeYears: [1091, 1092] }
                ]
            },
            geometry: {
                type: "Polygon",
                coordinates: [[
                    // WEST (Anatolia/Aegean)
                    [26.5, 39.0],  // Aegean coast
                    [28.0, 41.0],  // Near Constantinople
                    [30.0, 41.5],  // Black Sea

                    // NORTH
                    [35.0, 42.0],
                    [40.0, 43.0],  // Caucasus
                    [45.0, 42.0],  // Caspian West
                    [50.0, 42.0],  // Caspian East
                    [55.0, 44.0],  // Aral Sea region roughly

                    // EAST (Khurasan / Transoxiana borders)
                    [62.0, 40.0],  // Merv region
                    [64.0, 36.0],  // Near Ghurid lands
                    [62.0, 32.0],  // Sistan

                    // SOUTH
                    [60.0, 28.0],  // Makran coast
                    [56.0, 26.0],  // Persian Gulf mouth
                    [48.0, 30.0],  // Basra
                    [44.0, 32.0],  // Baghdad
                    [40.0, 34.0],  // Desert border
                    [36.0, 32.0],  // Jordan/Syria
                    [34.0, 30.0],  // Sinai border (Fatimid)

                    // BACK WEST
                    [32.0, 33.0],  // Mediterranean
                    [30.0, 36.0],  // Antalya
                    [26.5, 39.0]   // Loop close
                ]]
            }
        }
    ]
};

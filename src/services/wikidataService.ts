
interface WikidataItem {
    id: string;
    label: string;
    description?: string;
    lat: number;
    lng: number;
    year: number;
    type: 'battle' | 'city' | 'person';
}

const ENDPOINT = 'https://query.wikidata.org/sparql';

export const fetchBattlesByYearRange = async (year: number, range: number = 5): Promise<WikidataItem[]> => {
    const startYear = year - range;
    const endYear = year + range;

    const query = `
        SELECT ?item ?itemLabel ?itemDescription ?coord ?date WHERE {
          ?item wdt:P31/wdt:P279* wd:Q178561 .  # Instance of Battle
          ?item wdt:P585 ?date .               # Date
          ?item wdt:P625 ?coord .              # Coordinates
          
          BIND(YEAR(?date) AS ?year)
          FILTER(?year >= ${startYear} && ?year <= ${endYear})
          
          SERVICE wikibase:label { bd:serviceParam wikibase:language "tr,en". }
        }
        LIMIT 50
    `;

    try {
        const url = `${ENDPOINT}?query=${encodeURIComponent(query)}&format=json`;
        const response = await fetch(url, {
            headers: { 'Accept': 'application/json' }
        });

        if (!response.ok) return [];

        const data = await response.json();

        return data.results.bindings.map((b: any) => {
            // Point(39.15 42.5333) -> [39.15, 42.5333]
            const coords = b.coord.value.replace('Point(', '').replace(')', '').split(' ');
            return {
                id: b.item.value,
                label: b.itemLabel.value,
                description: b.itemDescription?.value,
                lng: parseFloat(coords[0]),
                lat: parseFloat(coords[1]),
                year: new Date(b.date.value).getFullYear(),
                type: 'battle'
            };
        });
    } catch (error) {
        console.error('Wikidata fetch error:', error);
        return [];
    }
};


interface WikiResult {
    title: string;
    extract: string;
    thumbnail?: string;
    url: string;
}

const CACHE: Record<string, WikiResult> = {};

export const fetchWikiSummary = async (query: string, lang: 'en' | 'tr' = 'en'): Promise<WikiResult | null> => {
    const cacheKey = `${lang}:${query}`;
    if (CACHE[cacheKey]) return CACHE[cacheKey];

    try {
        const endpoint = `https://${lang}.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query)}`;
        const response = await fetch(endpoint);

        if (!response.ok) return null;

        const data = await response.json();

        if (data.type === 'standard') {
            const result: WikiResult = {
                title: data.title,
                extract: data.extract,
                thumbnail: data.thumbnail?.source,
                url: data.content_urls.desktop.page
            };
            CACHE[cacheKey] = result;
            return result;
        }
        return null;
    } catch (error) {
        console.error('Wiki fetch error:', error);
        return null;
    }
};

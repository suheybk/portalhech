import React, { useEffect, useState } from 'react';
import { fetchWikiSummary } from '../../services/wikiService';
import { ExternalLink, BookOpen } from 'lucide-react';

interface WikiCardProps {
    query: string;
    lang?: 'en' | 'tr';
}

export const WikiCard: React.FC<WikiCardProps> = ({ query, lang = 'en' }) => {
    const [data, setData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let mounted = true;
        setLoading(true);
        fetchWikiSummary(query, lang).then(result => {
            if (mounted) {
                setData(result);
                setLoading(false);
            }
        });
        return () => { mounted = false; };
    }, [query, lang]);

    if (loading) return <div className="p-2 text-xs text-ink/40 animate-pulse">Loading generic history...</div>;
    if (!data) return null;

    return (
        <div className="mt-3 bg-white/50 rounded-lg border border-ink/10 overflow-hidden">
            {data.thumbnail && (
                <div className="h-24 w-full overflow-hidden relative">
                    <img
                        src={data.thumbnail}
                        alt={data.title}
                        className="w-full h-full object-cover transition-transform hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                </div>
            )}
            <div className="p-3">
                <div className="flex items-center gap-2 mb-1">
                    <BookOpen size={12} className="text-ink/60" />
                    <h4 className="font-serif font-bold text-sm text-ink">{data.title}</h4>
                </div>
                <p className="text-xs text-ink/80 leading-relaxed line-clamp-4">
                    {data.extract}
                </p>
                <a
                    href={data.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block mt-2 text-[10px] text-blue-600 hover:underline flex items-center gap-1"
                >
                    Read on Wikipedia <ExternalLink size={8} />
                </a>
            </div>
        </div>
    );
};

import { Card } from '../../UI/Card';
import { useStore } from '../../../store/useStore';

export const HomePanel = () => {
    const { setYear, setRegion } = useStore();

    return (
        <div className="space-y-6">
            <div className="text-center">
                <h1 className="text-2xl font-serif font-bold text-ink mb-1">PortalHech'e Hoşgeldiniz</h1>
                <p className="text-sm text-ink/60 italic">Tarih Boyunca Bir Yolculuk</p>
            </div>

            <section>
                <h2 className="text-xs font-bold text-ink/50 uppercase tracking-wider mb-3">Hızlı Başlangıç</h2>
                <div className="grid grid-cols-1 gap-3">
                    <Card
                        className="cursor-pointer hover:border-gold transition-colors"
                        onClick={() => setYear(1091)}
                    >
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-ink/5 rounded-lg text-xl">🕌</div>
                            <div>
                                <h3 className="font-bold text-ink">Gazali'nin Yolculuğu</h3>
                                <p className="text-xs text-ink/60">1091 - Bağdat Dönemi</p>
                            </div>
                        </div>
                    </Card>

                    <Card
                        className="cursor-pointer hover:border-gold transition-colors"
                        onClick={() => setRegion('middle-east')}
                    >
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-ink/5 rounded-lg text-xl">⚔️</div>
                            <div>
                                <h3 className="font-bold text-ink">Selçuklu Dönemi</h3>
                                <p className="text-xs text-ink/60">Büyük Selçuklu İmparatorluğu</p>
                            </div>
                        </div>
                    </Card>

                    <Card
                        className="cursor-pointer hover:border-gold transition-colors"
                        onClick={() => setRegion('bolu')}
                    >
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-ink/5 rounded-lg text-xl">🏔️</div>
                            <div>
                                <h3 className="font-bold text-ink">Bolu Tarihi</h3>
                                <p className="text-xs text-ink/60">Claudiopolis ve Ötesi</p>
                            </div>
                        </div>
                    </Card>
                </div>
            </section>
        </div>
    );
};

import React from 'react';
import { Menu, Search, Bell } from 'lucide-react';
import { Button } from '../UI/Button';

interface HeaderProps {
    onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
    return (
        <header className="absolute top-0 left-0 right-0 z-[1000] p-4 pointer-events-none flex items-start justify-between">
            <div className="flex items-center gap-4 pointer-events-auto">
                <Button
                    variant="secondary"
                    size="sm"
                    onClick={onMenuClick}
                    className="shadow-lg border-2 border-white"
                    leftIcon={<Menu size={18} />}
                >
                    Menu
                </Button>
                <div className="bg-white/80 backdrop-blur-md px-4 py-2 rounded-lg shadow-lg border border-ink/5 hidden md:block">
                    <span className="font-serif font-bold text-ink">PortalHech</span>
                    <span className="mx-2 text-gold">|</span>
                    <span className="text-xs font-medium text-ink/60 uppercase tracking-widest">Historical Atlas</span>
                </div>
            </div>

            <div className="flex gap-2 pointer-events-auto">
                <Button variant="ghost" size="sm" className="bg-white/80 backdrop-blur shadow-md rounded-full w-10 h-10 p-0">
                    <Search size={18} />
                </Button>
                <Button variant="ghost" size="sm" className="bg-white/80 backdrop-blur shadow-md rounded-full w-10 h-10 p-0">
                    <Bell size={18} />
                </Button>
            </div>
        </header>
    );
};

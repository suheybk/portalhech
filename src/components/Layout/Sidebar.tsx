import React, { useEffect, useRef, useState } from 'react';
import { X, Home, Layers, Filter, Search, Bookmark, Settings, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { HomePanel } from './Panels/HomePanel';
import { LayersPanel } from './Panels/LayersPanel';
import { SearchPanel } from './Panels/SearchPanel';
import { EditorPanel } from './Panels/EditorPanel';
import { PenTool } from 'lucide-react';

interface SidebarProps {
    isOpen: boolean;
    onClose: () => void;
}

type Tab = 'home' | 'layers' | 'filters' | 'search' | 'bookmarks' | 'settings' | 'about' | 'editor';

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
    const [activeTab, setActiveTab] = useState<Tab>('home');
    const sidebarRef = useRef<HTMLDivElement>(null);

    // 3. Click Outside Logic - Handled by Overlay

    // 4. ESC Key Logic
    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };

        document.addEventListener('keydown', handleEscape);
        return () => document.removeEventListener('keydown', handleEscape);
    }, [isOpen, onClose]);

    const renderContent = () => {
        switch (activeTab) {
            case 'home': return <HomePanel />;
            case 'layers': return <LayersPanel />;
            case 'search': return <SearchPanel />;
            case 'editor': return <EditorPanel />;
            // Add other cases as panels are built
            default: return <div className="p-4 text-ink/50 text-center">Panel Under Construction</div>;
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* 5. Overlay (Backdrop) */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-ink/20 z-[3000] backdrop-blur-sm"
                    />

                    {/* Sidebar Panel */}
                    <motion.aside
                        ref={sidebarRef}
                        initial={{ x: '-100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '-100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed top-0 left-0 h-full w-[400px] max-w-[85vw] bg-parchment border-r-4 border-gold z-[3001] shadow-2xl flex flex-col md:flex-row"
                    >
                        {/* Navigation Rail */}
                        <div className="w-16 bg-ink/5 border-r border-ink/10 flex flex-col items-center py-4 gap-4">
                            <NavIcon icon={<Home size={20} />} active={activeTab === 'home'} onClick={() => setActiveTab('home')} tooltip="Home" />
                            <NavIcon icon={<Layers size={20} />} active={activeTab === 'layers'} onClick={() => setActiveTab('layers')} tooltip="Layers" />
                            <NavIcon icon={<Filter size={20} />} active={activeTab === 'filters'} onClick={() => setActiveTab('filters')} tooltip="Filters" />
                            <NavIcon icon={<Search size={20} />} active={activeTab === 'search'} onClick={() => setActiveTab('search')} tooltip="Search" />
                            <NavIcon icon={<PenTool size={20} />} active={activeTab === 'editor'} onClick={() => setActiveTab('editor')} tooltip="Story Editor" />
                            <NavIcon icon={<Bookmark size={20} />} active={activeTab === 'bookmarks'} onClick={() => setActiveTab('bookmarks')} tooltip="Bookmarks" />
                            <div className="flex-1" />
                            <NavIcon icon={<Settings size={20} />} active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} tooltip="Settings" />
                            <NavIcon icon={<Info size={20} />} active={activeTab === 'about'} onClick={() => setActiveTab('about')} tooltip="About" />
                        </div>

                        {/* Content Area */}
                        <div className="flex-1 flex flex-col min-w-0">
                            <div className="p-4 border-b border-ink/10 flex items-center justify-between">
                                <h2 className="text-xl font-serif font-bold text-ink uppercase tracking-widest text-sm">
                                    {activeTab}
                                </h2>
                                <button
                                    onClick={onClose}
                                    className="p-2 hover:bg-ink/10 rounded-full text-ink transition-colors"
                                    aria-label="Close sidebar"
                                >
                                    <X size={20} />
                                </button>
                            </div>

                            <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
                                {renderContent()}
                            </div>
                        </div>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
};

const NavIcon = ({ icon, active, onClick, tooltip }: any) => (
    <button
        onClick={onClick}
        className={`p-3 rounded-xl transition-all ${active
            ? 'bg-ink text-gold shadow-lg scale-110'
            : 'text-ink/60 hover:bg-ink/10 hover:text-ink'
            }`}
        title={tooltip}
    >
        {icon}
    </button>
);

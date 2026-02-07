import { useState } from 'react';
import { GazaliJourneyOverlay } from './components/GazaliJourneyOverlay';
import { TimelineControl } from './components/TimelineControl';
import { MapEngine } from './components/MapEngine';
import { LayerManager } from './components/LayerManager';
import { Sidebar } from './components/Layout/Sidebar';
import { Header } from './components/Layout/Header';
import { BoluLayer } from './components/BoluLayer';
import { ParallaxHero } from './components/UI/ParallaxHero';
import { OnboardingTour } from './components/UI/OnboardingTour';

function App() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const toggleSidebar = () => setIsSidebarOpen(prev => !prev);

    // UI State
    const [showHero, setShowHero] = useState(true);
    const [showOnboarding, setShowOnboarding] = useState(false);

    const handleEnterPortal = () => {
        setShowHero(false);
        const hasSeen = localStorage.getItem('hasSeenOnboarding');
        if (!hasSeen) {
            setShowOnboarding(true);
        }
    };

    const handleOnboardingComplete = () => {
        setShowOnboarding(false);
        localStorage.setItem('hasSeenOnboarding', 'true');
    };

    return (
        <main className="relative w-full h-screen overflow-hidden bg-parchment">

            {showHero && <ParallaxHero onEnter={handleEnterPortal} />}
            {showOnboarding && <OnboardingTour onComplete={handleOnboardingComplete} />}

            <Header onMenuClick={toggleSidebar} />

            <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

            {/* Advanced Map Engine */}
            <MapEngine>
                {/* Historical Layers (Political, etc.) */}
                <LayerManager />

                {/* Gazali Journey Layer */}
                <GazaliJourneyOverlay />

                {/* Bolu Regional Layer */}
                <BoluLayer />
            </MapEngine>

            {/* Timeline Controls */}
            <TimelineControl />
        </main>
    );
}

export default App;

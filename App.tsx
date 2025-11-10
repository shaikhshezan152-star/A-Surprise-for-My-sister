
import React, { useState, useRef, useEffect } from 'react';
import Homepage from './components/Homepage';
import Games from './components/Games';
import FinalMessage from './components/FinalMessage';
import FloatingHearts from './components/FloatingHearts';

type View = 'home' | 'games' | 'final';

const MusicNoteIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l10-3v13M9 19c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2zm10-13c-1.105 0-2 .895-2 2s.895 2 2 2 2-.895 2-2-.895-2-2-2z" />
    </svg>
);

const MuteIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15zM17 14l4-4m-4 0l4 4" />
    </svg>
);

const BackIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
    </svg>
);


export default function App() {
    const [view, setView] = useState<View>('home');
    const [isMuted, setIsMuted] = useState(true);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    useEffect(() => {
        audioRef.current = document.getElementById('background-music') as HTMLAudioElement;
        if(audioRef.current) {
            audioRef.current.volume = 0.3;
        }
    }, []);

    const handlePlayMusic = () => {
        if (audioRef.current && audioRef.current.paused) {
            audioRef.current.play().catch(error => console.log("Audio autoplay was prevented."));
            setIsMuted(false);
        }
    };

    const toggleMute = () => {
        if (audioRef.current) {
            audioRef.current.muted = !audioRef.current.muted;
            setIsMuted(audioRef.current.muted);
        }
    };

    const handleSurpriseClick = () => {
        handlePlayMusic();
        setView('games');
    };
    
    const handleFinalSurpriseClick = () => {
        setView('final');
    };

    const handleBackClick = () => {
        if (view === 'games') {
            setView('home');
        } else if (view === 'final') {
            setView('games');
        }
    };

    const renderView = () => {
        switch (view) {
            case 'games':
                return <Games onFinalSurpriseClick={handleFinalSurpriseClick} />;
            case 'final':
                return <FinalMessage />;
            case 'home':
            default:
                return <Homepage onSurpriseClick={handleSurpriseClick} />;
        }
    };

    return (
        <div className="relative min-h-screen w-full overflow-hidden flex items-center justify-center p-4">
            <FloatingHearts />
             {view !== 'home' && (
                <button
                    onClick={handleBackClick}
                    className="absolute top-4 left-4 z-50 p-2 rounded-full bg-white/50 text-pink-500 hover:bg-white/80 backdrop-blur-sm transition-all shadow-lg"
                    aria-label="Go back"
                >
                    <BackIcon />
                </button>
            )}
            <button
                onClick={toggleMute}
                className="absolute top-4 right-4 z-50 p-2 rounded-full bg-white/50 text-pink-500 hover:bg-white/80 backdrop-blur-sm transition-all shadow-lg"
            >
                {isMuted ? <MuteIcon /> : <MusicNoteIcon />}
            </button>
            <main className="z-10 w-full">
                {renderView()}
            </main>
        </div>
    );
}
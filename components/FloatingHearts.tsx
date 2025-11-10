import React from 'react';

// FIX: Define a props type to be used by the components.
// This helps TypeScript correctly handle React's special `key` prop
// and avoids excess property checking errors on lines 31, 33, and 35.
interface ItemProps {
    style: React.CSSProperties;
}

// FIX: Explicitly type Heart as a React Function Component (React.FC).
// This tells TypeScript that it is a React component, which allows the use of the special 'key' prop without it being in ItemProps.
const Heart: React.FC<ItemProps> = ({ style }) => (
    <div className="absolute text-pink-300 text-2xl animate-float" style={style}>
        💖
    </div>
);

// FIX: Explicitly type Butterfly as a React Function Component (React.FC).
// This tells TypeScript that it is a React component, which allows the use of the special 'key' prop without it being in ItemProps.
const Butterfly: React.FC<ItemProps> = ({ style }) => (
     <div className="absolute text-purple-300 text-2xl animate-float" style={style}>
        🦋
    </div>
);

// FIX: Explicitly type Sparkle as a React Function Component (React.FC).
// This tells TypeScript that it is a React component, which allows the use of the special 'key' prop without it being in ItemProps.
const Sparkle: React.FC<ItemProps> = ({ style }) => (
     <div className="absolute text-yellow-200 text-xl animate-float" style={style}>
        ✨
    </div>
);

const FloatingHearts: React.FC = () => {
    const items = Array.from({ length: 20 }).map((_, i) => {
        const style = {
            left: `${Math.random() * 100}%`,
            animationDuration: `${Math.random() * 10 + 10}s`,
            animationDelay: `${Math.random() * 15}s`,
        };
        const type = Math.random();
        if (type < 0.6) {
            return <Heart key={i} style={style} />;
        } else if (type < 0.85) {
            return <Butterfly key={i} style={style} />;
        } else {
            return <Sparkle key={i} style={style} />;
        }
    });

    return <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">{items}</div>;
};

export default FloatingHearts;
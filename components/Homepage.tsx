import React from 'react';

interface HomepageProps {
    onSurpriseClick: () => void;
}

const Homepage: React.FC<HomepageProps> = ({ onSurpriseClick }) => {
    return (
        <div className="text-center text-gray-700 flex flex-col items-center justify-center min-h-[80vh]">
            <div className="bg-white/60 backdrop-blur-md p-8 rounded-3xl shadow-2xl shadow-pink-200/50 max-w-2xl w-full animate-fade-in-up">
                <h1 className="font-pacifico text-4xl md:text-6xl text-pink-500 animate-sparkle-pulse">
                    For My Sweet Sister Mahiii🤍
                </h1>
                <p className="mt-6 text-lg md:text-xl text-purple-700 leading-relaxed">
                    Tu sirf meri behen nahi, meri sabse khaas dost hai.<br/>
                    Yeh chhoti si website maine tere liye banayi hai,<br/>
                    taaki tujhe hamesha yaad rahe ki tu mere liye kitni important hai 🤍
                </p>
                <button
                    onClick={onSurpriseClick}
                    className="mt-10 px-8 py-4 bg-pink-400 text-white font-bold text-xl rounded-full shadow-lg hover:bg-pink-500 transform hover:scale-110 transition-all duration-300 ease-in-out focus:outline-none focus:ring-4 focus:ring-pink-300"
                >
                    Click for a surprise!
                </button>
            </div>
        </div>
    );
};

export default Homepage;
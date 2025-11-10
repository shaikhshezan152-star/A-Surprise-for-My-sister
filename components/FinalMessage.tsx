import React from 'react';

const FinalMessage: React.FC = () => {
    return (
        <div className="text-center text-gray-700 flex flex-col items-center justify-center min-h-[80vh]">
            <div className="bg-white/60 backdrop-blur-md p-8 md:p-12 rounded-3xl shadow-2xl shadow-pink-200/50 max-w-3xl w-full animate-fade-in-up">
                <h1 className="font-pacifico text-3xl md:text-5xl text-pink-500 animate-sparkle-pulse mb-6">
                    Always Remember...
                </h1>
                <p className="text-xl md:text-2xl text-purple-700 leading-relaxed">
                    Chahe hum kitni bhi door kyun na ho,
                    <br />
                    tu hamesha meri duaon me rahegi.
                </p>
                 <p className="mt-8 text-xl md:text-2xl text-pink-600 font-semibold leading-relaxed">
                    Hamesha muskurati rehna, kyuki teri smile duniya ki sabse keemti cheez hai mere liye. 
                    <br/>
                    I'll always be there for you, no matter what. 🤍
                </p>
                <p className="mt-6 text-xl md:text-2xl font-semibold text-purple-700">
                    — Tera Bhai 💫
                </p>
            </div>
        </div>
    );
};

export default FinalMessage;
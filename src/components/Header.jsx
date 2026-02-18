import React from 'react';

const Header = () => {
    return (
        <header className="bg-white border-b border-gray-100 py-4 px-6 mb-8 sticky top-0 z-10">
            <div className="max-w-7xl mx-auto flex items-center gap-3">
                <div className="w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                    <img src="/logo.png" alt="Córdoba Bets Logo" className="w-full h-full object-cover" />
                </div>
                <div>
                    <h1 className="text-xl font-bold text-gray-900 tracking-tight">Córdoba Bets</h1>
                    <p className="text-xs text-gray-500 font-medium">GENERADOR DE PRONÓSTICOS</p>
                </div>
            </div>
        </header>
    );
};

export default Header;

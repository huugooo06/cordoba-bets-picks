import React, { forwardRef } from 'react';
import { Trophy, Calendar, Target, TrendingUp, Wallet } from 'lucide-react';

const BetPreview = forwardRef(({ data }, ref) => {
    // Date formatting for the preview
    const today = new Date().toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    return (
        <div className="flex justify-center items-start p-4">
            <div
                ref={ref}
                id="bet-preview"
                className="w-[800px] text-[16px] bg-slate-950 rounded-3xl shadow-2xl overflow-hidden border border-slate-900 flex flex-col font-sans relative"
            >
                {/* Header - Compact */}
                <div className="bg-black px-6 py-4 text-white relative overflow-hidden z-20 flex justify-between items-center h-20 border-b border-slate-900">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-500 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>

                    <div className="flex items-center gap-3 relative z-10">
                        <div className="w-10 h-10 rounded-lg overflow-hidden bg-emerald-500/10 backdrop-blur-sm p-0.5 flex-shrink-0">
                            <img src="/logo.png" alt="Logo" className="w-full h-full object-cover rounded-md" />
                        </div>
                        <div>
                            <h3 className="font-black text-lg leading-none tracking-tight text-white">CÓRDOBA BETS</h3>
                            <p className="text-[9px] text-slate-400 tracking-[0.25em] font-bold uppercase mt-0.5">Premium Picks</p>
                        </div>
                    </div>

                    <div className="text-right relative z-10 flex flex-col items-end justify-center h-full">
                        <div className="flex items-center justify-end gap-1.5 text-emerald-400 text-[10px] font-bold uppercase tracking-wider mb-1">
                            <Calendar className="w-3 h-3" />
                            <span className="whitespace-nowrap">{data.competition || 'Competición'}</span>
                        </div>
                        <p className="text-[10px] text-slate-500 capitalize font-medium whitespace-nowrap">{today}</p>
                    </div>
                </div>

                {/* Main Content */}
                <div className="flex-1 flex flex-col bg-slate-950 relative">

                    {/* Images Section */}
                    {(data.eventImage || data.playerImage) && (
                        <div className="w-full h-52 flex bg-black border-b-4 border-emerald-500 relative z-10">
                            {/* Event Image */}
                            {data.eventImage && (
                                <div className={`${data.playerImage ? 'w-1/2 border-r border-slate-900' : 'w-full'} h-full relative overflow-hidden flex items-center justify-center group`}>
                                    {/* Darker Blurred Background */}
                                    <div
                                        className="absolute inset-0 bg-cover bg-center opacity-20 blur-xl scale-110"
                                        style={{ backgroundImage: `url(${data.eventImage})` }}
                                    ></div>
                                    {/* Main Image (Background Contain) */}
                                    <div
                                        className="relative z-10 w-full h-full transition-transform duration-500 group-hover:scale-105"
                                        style={{
                                            backgroundImage: `url(${data.eventImage})`,
                                            backgroundSize: 'contain',
                                            backgroundPosition: 'center',
                                            backgroundRepeat: 'no-repeat'
                                        }}
                                    ></div>
                                </div>
                            )}

                            {/* Player Image */}
                            {data.playerImage && (
                                <div className={`${data.eventImage ? 'w-1/2' : 'w-full'} h-full relative overflow-hidden flex items-center justify-center group`}>
                                    {/* Darker Blurred Background */}
                                    <div
                                        className="absolute inset-0 bg-cover bg-center opacity-20 blur-xl scale-110"
                                        style={{ backgroundImage: `url(${data.playerImage})` }}
                                    ></div>
                                    {/* Main Image (Background Contain) */}
                                    <div
                                        className="relative z-10 w-full h-full transition-transform duration-500 group-hover:scale-105"
                                        style={{
                                            backgroundImage: `url(${data.playerImage})`,
                                            backgroundSize: 'contain',
                                            backgroundPosition: 'center',
                                            backgroundRepeat: 'no-repeat'
                                        }}
                                    ></div>
                                </div>
                            )}
                        </div>
                    )}

                    <div className="p-6 flex-1 flex flex-col gap-6 relative z-10 justify-center">
                        {/* Event Name */}
                        <div className="text-center w-full pt-2">
                            <p className="text-[11px] font-black text-emerald-500 uppercase tracking-[0.3em] mb-4">Partido / Evento</p>
                            <h1 className="text-6xl font-black text-white leading-[0.9] tracking-tight drop-shadow-sm px-4">
                                {data.event || 'Evento del Partido'}
                            </h1>
                        </div>

                        {/* Market / Pick */}
                        <div className="flex justify-center w-full relative">

                            <div className="flex items-center justify-center w-full">
                                <div className="text-4xl font-bold text-slate-100 bg-slate-900/50 border border-slate-800 rounded-2xl py-6 px-10 shadow-sm inline-block backdrop-blur-sm mx-auto max-w-[90%] leading-none">
                                    {data.market || 'Selección del Pronóstico'}
                                </div>
                            </div>
                        </div>

                        {/* Argument (Optional) */}
                        {data.argument && (
                            <div className="bg-slate-900/50 rounded-xl p-5 border border-slate-800 text-base text-slate-300 font-medium leading-relaxed text-center relative mx-4 shadow-sm backdrop-blur-sm">
                                <span className="relative z-10 block italic">"{data.argument}"</span>
                            </div>
                        )}

                        <div className="mt-2 grid grid-cols-2 gap-4 pb-2">
                            {/* Stake - Safer Flex Layout */}
                            <div className="bg-slate-900 rounded-xl h-36 flex flex-col justify-between p-6 shadow-lg border border-slate-800 relative w-full overflow-hidden">
                                <div className="text-[11px] uppercase tracking-[0.25em] text-slate-500 font-bold flex items-center gap-2">
                                    <Wallet className="w-4 h-4" /> Stake
                                </div>
                                <div className="text-6xl font-black text-white leading-none text-right">
                                    {data.stake || '1'}
                                </div>
                            </div>

                            {/* Odds - Safer Flex Layout */}
                            <div className="bg-emerald-600 rounded-xl h-36 flex flex-col justify-between p-6 shadow-lg border border-emerald-500 relative w-full overflow-hidden">
                                <div className="text-[11px] uppercase tracking-[0.25em] text-emerald-100 font-bold flex items-center gap-2">
                                    <TrendingUp className="w-4 h-4" /> Cuota
                                </div>
                                <div className="text-6xl font-black text-white leading-none text-right">
                                    {data.odds || '1.00'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="bg-black border-t border-slate-900 p-3 flex justify-between items-center z-20 text-[9px] text-slate-700 font-bold tracking-[0.2em] uppercase">
                    <span>Córdoba Bets</span>
                    <span>Analytics & Picks</span>
                </div>
            </div>
        </div>
    );
});

export default BetPreview;


import React, { forwardRef } from 'react';
import { Calendar, Target, TrendingUp, Wallet, Quote, Zap, ShieldCheck } from 'lucide-react';

const BetPreview = forwardRef(({ data }, ref) => {
    // Date formatting for the preview
    const today = new Date().toLocaleDateString('es-ES', {
        weekday: 'short',
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });

    return (
        <div className="flex justify-center flex-col items-center p-8 bg-[#010302] min-h-screen">
            <div
                ref={ref}
                id="bet-preview"
                className="w-[800px] bg-[#030705] rounded-[2.5rem] shadow-[0_30px_100px_rgba(0,0,0,1)] overflow-hidden border border-white/5 flex flex-col font-sans relative pb-0"
            >
                {/* Global Ambient Glows */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#00ff87] rounded-full blur-[150px] opacity-[0.08] pointer-events-none"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#00ff87] rounded-full blur-[150px] opacity-[0.05] pointer-events-none"></div>

                {/* Micro Tech Grid */}
                <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>

                {/* Header and Hero Images Block perfectly blended */}
                <div className="relative w-full z-0 flex bg-[#030705] min-h-[120px]">
                    {/* The Header overlays everything at the very top */}
                    <div className="absolute top-0 inset-x-0 px-8 py-8 flex justify-between items-start z-30">
                        <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-[14px] bg-black/40 backdrop-blur-xl border border-white/10 p-1.5 shadow-[0_0_20px_rgba(0,255,135,0.2)]">
                                <img src="/logo.png" alt="Logo" className="w-full h-full object-cover rounded-md" />
                            </div>
                            <div className="flex flex-col">
                                <h3 className="font-black text-[22px] text-white tracking-[0.1em] drop-shadow-md leading-none mb-1">CÓRDOBA BETS</h3>
                                <div className="flex items-center gap-2">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#00ff87] shadow-[0_0_8px_#00ff87]"></div>
                                    <p className="text-[#00ff87] text-[9px] font-black tracking-[0.4em] uppercase">Premium Insider</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col items-end">
                            <div className="bg-black/40 backdrop-blur-xl border border-white/10 px-5 py-2 rounded-full flex items-center gap-2 mb-2 shadow-[0_5px_15px_rgba(0,0,0,0.5)]">
                                <Calendar className="w-3.5 h-3.5 text-[#00ff87]" />
                                <span className="text-white text-[11px] font-bold uppercase tracking-[0.15em]">{data.competition || 'Competición'}</span>
                            </div>
                            <span className="text-white/40 text-[10px] font-bold tracking-[0.2em] uppercase px-3">{today}</span>
                        </div>
                    </div>

                    {/* Images with Fade (only rendered if they exist) */}
                    {(data.eventImage || data.playerImage) && (
                        <div className="w-full h-[520px] flex mx-auto relative overflow-hidden">
                            {/* Base darker background */}
                            <div className="absolute inset-0 bg-black/50 z-10 pointer-events-none"></div>

                            <div className="absolute inset-0 pt-[100px] pb-[60px] flex z-10 w-full">
                                {data.eventImage && (
                                    <div className={`relative ${data.playerImage ? 'w-1/2' : 'w-full'} h-full flex items-center justify-center p-2`}>
                                        <div className="absolute inset-0 bg-cover bg-center opacity-30 blur-2xl scale-110 -z-10" style={{ backgroundImage: `url(${data.eventImage})` }}></div>
                                        <div className="relative z-0 w-full h-full bg-contain bg-center bg-no-repeat drop-shadow-2xl" style={{ backgroundImage: `url(${data.eventImage})` }}></div>
                                    </div>
                                )}
                                {data.playerImage && (
                                    <div className={`relative ${data.eventImage ? 'w-1/2' : 'w-full'} h-full flex items-center justify-center p-2`}>
                                        <div className="absolute inset-0 bg-cover bg-center opacity-30 blur-2xl scale-110 -z-10" style={{ backgroundImage: `url(${data.playerImage})` }}></div>
                                        <div className="relative z-0 w-full h-full bg-contain bg-center bg-no-repeat drop-shadow-2xl" style={{ backgroundImage: `url(${data.playerImage})` }}></div>
                                    </div>
                                )}
                            </div>

                            {/* Vertical Fades to blend into background color  */}
                            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#030705] via-[#030705]/90 to-transparent z-20 pointer-events-none"></div>
                            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#030705]/90 via-black/40 to-transparent z-20 pointer-events-none"></div>
                        </div>
                    )}
                </div>

                {/* Content Section */}
                <div className={`relative z-20 flex flex-col px-10 pb-6 ${(data.eventImage || data.playerImage) ? '-mt-16' : 'mt-8'}`}>

                    {/* Event Name */}
                    <div className="text-center w-full mb-8 flex flex-col items-center">
                        <div className="inline-flex items-center justify-center gap-3 mb-3 opacity-80">
                            <div className="w-8 h-[1px] bg-gradient-to-r from-transparent to-[#00ff87]"></div>
                            <span className="text-[#00ff87] text-[10px] font-black uppercase tracking-[0.5em] shadow-black">Encuentro Oficial</span>
                            <div className="w-8 h-[1px] bg-gradient-to-l from-transparent to-[#00ff87]"></div>
                        </div>
                        <h1 className="text-[48px] font-black text-white leading-[0.9] tracking-tighter uppercase max-w-[90%]" style={{ textShadow: '0 10px 40px rgba(0,0,0,0.9)' }}>
                            {data.event || 'Evento del Partido'}
                        </h1>
                    </div>

                    {/* Market / Pick as a highly polished Neon Pill */}
                    <div className="flex justify-center w-full mb-10">
                        <div className="relative group">
                            {/* Intense backdrop glow */}
                            <div className="absolute -inset-1.5 bg-[#00ff87] rounded-full blur-xl opacity-25"></div>

                            {/* Glasspill Container */}
                            <div className="relative bg-black/80 backdrop-blur-xl border border-[#00ff87]/40 rounded-full py-3 px-10 flex items-center gap-4 shadow-[inset_0_0_20px_rgba(0,255,135,0.15)]">
                                <div className="bg-[#00ff87]/10 p-2 rounded-full border border-[#00ff87]/30">
                                    <Target className="w-5 h-5 text-[#00ff87]" />
                                </div>
                                <span className="text-[24px] font-black text-white uppercase tracking-tight leading-none pt-1">
                                    {data.market || 'Selección del Pronóstico'}
                                </span>
                            </div>
                        </div>
                    </div>                    {/* Argument Block */}
                    {data.argument && (
                        <div className="relative mb-8 w-[90%] mx-auto z-10 transition-transform duration-500 hover:scale-[1.01]">
                            <div className="absolute -inset-4 bg-[#00ff87] rounded-[3rem] blur-[60px] opacity-[0.12]"></div>
                            
                            <div className="relative bg-[#050B08] border border-white/5 p-1.5 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                                <div className="relative bg-gradient-to-b from-[#08120D] to-[#040806] rounded-[1.75rem] px-8 py-6 overflow-hidden flex flex-col items-center justify-center min-h-[100px] border border-[#00ff87]/10">
                                    
                                    <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#00ff87 1px, transparent 1px), linear-gradient(90deg, #00ff87 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
                                    
                                    <div className="absolute top-0 left-1/2 -translate-x-1/2 bg-[#00ff87] text-[#050B08] px-8 py-1.5 rounded-b-xl shadow-[0_10px_30px_rgba(0,255,135,0.3)] flex items-center gap-2">
                                        <Zap className="w-3.5 h-3.5 fill-[#050B08]" />
                                        <span className="font-black text-[10px] uppercase tracking-[0.4em] whitespace-nowrap">Análisis</span>
                                    </div>

                                    <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-[#00ff87]/40 rounded-tl-md"></div>
                                    <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-[#00ff87]/40 rounded-br-md"></div>

                                    <p className="relative z-10 text-[18px] font-black text-white text-center leading-[1.6] tracking-wide drop-shadow-[0_2px_10px_rgba(0,0,0,1)] px-4 pt-5 pb-0" style={{ textWrap: 'balance' }}>
                                        <span className="text-[#00ff87]/80 text-[26px] leading-none align-top mr-1 font-serif">"</span>
                                        {data.argument}
                                        <span className="text-[#00ff87]/80 text-[26px] leading-none align-bottom ml-1 font-serif">"</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Odds & Stake Grid - Massive Tech Dials */}
                    <div className="grid grid-cols-2 gap-5 w-full mt-auto mb-1">
                        {/* Stake Panel */}
                        <div className="relative bg-[#060D09] rounded-[2rem] border border-white/5 p-6 flex items-center justify-between overflow-hidden shadow-[inset_0_4px_20px_rgba(0,0,0,0.5)]">
                            <div className="absolute -top-10 -right-10 w-32 h-32 bg-[#00ff87]/5 rounded-full blur-2xl"></div>

                            <div className="flex flex-col gap-2 relative z-10 w-full">
                                <div className="flex items-center gap-2">
                                    <div className="bg-black/50 p-1.5 rounded border border-white/5">
                                        <Wallet className="w-3.5 h-3.5 text-[#00ff87]/70" />
                                    </div>
                                    <span className="text-[11px] font-black uppercase tracking-[0.3em] text-[#00ff87]/70">Stake</span>
                                </div>
                                <div className="text-[60px] font-black text-white leading-none tracking-tighter drop-shadow-2xl text-center w-full mt-1">
                                    {data.stake || '1'}
                                </div>
                            </div>
                        </div>

                        {/* Odds Panel */}
                        <div className="relative bg-gradient-to-br from-[#00ff87] to-[#00b35c] rounded-[2rem] border border-white/20 p-6 flex items-center justify-between overflow-hidden shadow-[0_15px_40px_rgba(0,255,135,0.25)]">
                            <div className="absolute inset-0 opacity-[0.08]" style={{ backgroundImage: 'repeating-linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)', backgroundSize: '20px 20px', backgroundPosition: '0 0' }}></div>

                            <div className="flex flex-col gap-2 relative z-10 w-full">
                                <div className="flex items-center gap-2">
                                    <div className="bg-black/10 p-1.5 rounded border border-black/10">
                                        <TrendingUp className="w-3.5 h-3.5 text-[#011409]" />
                                    </div>
                                    <span className="text-[11px] font-black uppercase tracking-[0.3em] text-[#011409]">Cuota</span>
                                </div>
                                <div className="text-[60px] font-black text-[#011409] leading-none tracking-tighter drop-shadow-sm text-center w-full mt-1">
                                    {data.odds || '1.00'}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Section */}
                <div className="px-10 py-6 mt-6 border-t border-white/5 flex justify-between items-center bg-black/60 relative z-20">
                    <div className="flex items-center gap-2 text-[#00ff87]/70">
                        <ShieldCheck className="w-4 h-4" />
                        <span className="text-[10px] font-black tracking-[0.4em] uppercase">Info Verificada</span>
                    </div>
                    <span className="text-[9px] text-white/30 font-bold tracking-[0.5em] uppercase">Cordoba Bets Analytics</span>
                </div>
            </div>
        </div>
    );
});

export default BetPreview;



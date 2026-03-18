import React from 'react';
import VoiceDictation from './VoiceDictation';

const BetForm = ({ data, onChange, onImageUpload, onImagePaste, onImageRemove, onDictationParsed }) => {
    const inputClasses = "w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 transition-all outline-none bg-gray-50 text-gray-700 text-sm";
    const labelClasses = "block text-xs font-semibold text-gray-500 mb-1.5 uppercase tracking-wide";

    const handlePasteClick = async (fieldName) => {
        try {
            const clipboardItems = await navigator.clipboard.read();
            for (const item of clipboardItems) {
                const imageType = item.types.find(type => type.startsWith('image/'));
                if (imageType) {
                    const blob = await item.getType(imageType);
                    onImagePaste(fieldName, blob);
                    return; // Stop after finding first image
                }
            }
            alert("No se encontró ninguna imagen en el portapapeles.");
        } catch (err) {
            console.error('Failed to read clipboard contents: ', err);
            alert("Error al leer del portapapeles. Asegúrate de dar permisos.");
        }
    };

    return (
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
            <h2 className="text-lg font-bold text-gray-800 mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-emerald-500 rounded-full"></span>
                Detalles del Pronóstico
            </h2>

            <VoiceDictation onDataParsed={onDictationParsed} />

            <div className="space-y-5">
                <div>
                    <label className={labelClasses}>Evento / Partido</label>
                    <input
                        type="text"
                        name="event"
                        value={data.event}
                        onChange={onChange}
                        placeholder="Ej: Real Madrid vs Barcelona"
                        className={inputClasses}
                    />
                </div>

                <div>
                    <label className={labelClasses}>Tipo de Apuesta</label>
                    <input
                        type="text"
                        name="market"
                        value={data.market}
                        onChange={onChange}
                        placeholder="Ej: Gana Real Madrid"
                        className={inputClasses}
                    />
                </div>

                <div>
                    <label className={labelClasses}>Competición</label>
                    <input
                        type="text"
                        name="competition"
                        value={data.competition}
                        onChange={onChange}
                        placeholder="Ej: La Liga · Jornada 10"
                        className={inputClasses}
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className={labelClasses}>Cuota</label>
                        <input
                            type="text"
                            name="odds"
                            value={data.odds}
                            onChange={onChange}
                            placeholder="1.90"
                            className={`${inputClasses} font-mono`}
                        />
                    </div>
                    <div>
                        <label className={labelClasses}>Stake</label>
                        <input
                            type="number"
                            name="stake"
                            value={data.stake}
                            onChange={onChange}
                            placeholder="1-10"
                            min="1"
                            max="10"
                            className={`${inputClasses} font-mono`}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                        <label className={labelClasses}>Imagen Evento</label>
                        {data.eventImage ? (
                            <div className="flex items-center justify-between bg-emerald-50 border border-emerald-100 p-2 rounded-lg">
                                <span className="text-xs text-emerald-700 font-medium truncate max-w-[100px]">Imagen Cargada</span>
                                <button
                                    onClick={() => onImageRemove('eventImage')}
                                    className="text-emerald-600 hover:text-red-500 transition-colors p-1"
                                    title="Eliminar imagen"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
                                </button>
                            </div>
                        ) : (
                            <div className="flex gap-2">
                                <input
                                    type="file"
                                    name="eventImage"
                                    onChange={onImageUpload}
                                    accept="image/*"
                                    className="w-full text-xs text-slate-500 file:mr-2 file:py-2 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
                                />
                                <button
                                    onClick={() => handlePasteClick('eventImage')}
                                    type="button"
                                    className="bg-gray-100 hover:bg-gray-200 text-gray-600 p-2 rounded-lg text-xs font-semibold transition-colors"
                                    title="Pegar imagen del portapapeles"
                                >
                                    Pegar
                                </button>
                            </div>
                        )}
                    </div>
                    <div>
                        <label className={labelClasses}>Img Jugador (Opcional)</label>
                        {data.playerImage ? (
                            <div className="flex items-center justify-between bg-blue-50 border border-blue-100 p-2 rounded-lg">
                                <span className="text-xs text-blue-700 font-medium truncate max-w-[100px]">Imagen Cargada</span>
                                <button
                                    onClick={() => onImageRemove('playerImage')}
                                    className="text-blue-600 hover:text-red-500 transition-colors p-1"
                                    title="Eliminar imagen"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
                                </button>
                            </div>
                        ) : (
                            <div className="flex gap-2">
                                <input
                                    type="file"
                                    name="playerImage"
                                    onChange={onImageUpload}
                                    accept="image/*"
                                    className="w-full text-xs text-slate-500 file:mr-2 file:py-2 file:px-3 file:rounded-md file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                                />
                                <button
                                    onClick={() => handlePasteClick('playerImage')}
                                    type="button"
                                    className="bg-gray-100 hover:bg-gray-200 text-gray-600 p-2 rounded-lg text-xs font-semibold transition-colors"
                                    title="Pegar imagen del portapapeles"
                                >
                                    Pegar
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <div>
                    <label className={labelClasses}>Argumentación</label>
                    <textarea
                        name="argument"
                        value={data.argument}
                        onChange={onChange}
                        placeholder="Explica brevemente por qué has elegido este pronóstico..."
                        rows="4"
                        className={inputClasses}
                    ></textarea>
                </div>
            </div>
        </div>
    );
};

export default BetForm;

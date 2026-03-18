import React, { useState, useRef } from 'react';
import { toPng } from 'html-to-image';
import { Download, Share2, Clipboard, Check } from 'lucide-react';
import Header from './components/Header';
import BetForm from './components/BetForm';
import BetPreview from './components/BetPreview';

function App() {
    const [betData, setBetData] = useState({
        event: '',
        market: '',
        competition: '',
        odds: '',
        stake: '',
        argument: '',
        eventImage: null,
        playerImage: null
    });

    const [copied, setCopied] = useState(false);
    const previewRef = useRef(null);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setBetData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleDictationParsed = (parsedData) => {
        setBetData(prev => {
            const newData = { ...prev };
            if (parsedData.event) newData.event = parsedData.event;
            if (parsedData.market) newData.market = parsedData.market;
            if (parsedData.competition) newData.competition = parsedData.competition;
            if (parsedData.odds) newData.odds = parsedData.odds;
            if (parsedData.stake) newData.stake = parsedData.stake;
            if (parsedData.argument) newData.argument = parsedData.argument;
            return newData;
        });
    };

    const processImageFile = (name, file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
            setBetData(prev => ({
                ...prev,
                [name]: reader.result
            }));
        };
        reader.readAsDataURL(file);
    };

    const handleImageUpload = (e) => {
        const { name, files } = e.target;
        if (files && files[0]) {
            processImageFile(name, files[0]);
        }
    };

    const handleImagePaste = (name, file) => {
        processImageFile(name, file);
    };

    const handleImageRemove = (name) => {
        setBetData(prev => ({
            ...prev,
            [name]: null
        }));
    };

    const generateImage = async () => {
        if (previewRef.current) {
            // Scroll to top to avoid scroll offsets
            window.scrollTo(0, 0);

            try {
                return await toPng(previewRef.current, {
                    quality: 1.0,
                    pixelRatio: 3, // High resolution
                    backgroundColor: '#010302', // Fondo oscuro sólido para evitar esquinas blancas
                    style: {
                        transform: 'none',
                        margin: '0'
                    }
                });
            } catch (error) {
                console.error("Error generating image:", error);
                return null;
            }
        }
        return null;
    };

    const handleExport = async () => {
        try {
            const dataUrl = await generateImage();
            if (dataUrl) {
                const link = document.createElement("a");
                link.href = dataUrl;
                link.download = `CordobaBets_${Date.now()}.png`;
                link.click();
            }
        } catch (error) {
            console.error("Error exporting image:", error);
        }
    };

    const handleCopy = async () => {
        try {
            const dataUrl = await generateImage();
            if (dataUrl) {
                const blob = await (await fetch(dataUrl)).blob();
                if (blob) {
                    navigator.clipboard.write([
                        new ClipboardItem({ 'image/png': blob })
                    ]).then(() => {
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                    }).catch(console.error);
                }
            }
        } catch (error) {
            console.error("Error copying to clipboard:", error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50/50 pb-12">
            <Header />

            <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-12 items-center">

                    {/* Input Section */}
                    <div className="w-full max-w-2xl bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
                        <div className="bg-slate-900 px-6 py-4 border-b border-gray-800">
                            <h2 className="text-white font-bold text-lg flex items-center gap-2">
                                <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                                Configuración del Pronóstico
                            </h2>
                        </div>
                        <div className="p-6">
                            <BetForm
                                data={betData}
                                onChange={handleChange}
                                onImageUpload={handleImageUpload}
                                onImagePaste={handleImagePaste}
                                onImageRemove={handleImageRemove}
                                onDictationParsed={handleDictationParsed}
                            />

                            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <button
                                    onClick={handleExport}
                                    className="bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-6 rounded-xl shadow-xl shadow-slate-200 transition-all flex justify-center items-center gap-3 transform active:scale-[0.98] group"
                                >
                                    <Download className="w-5 h-5 group-hover:animate-bounce" />
                                    <span className="text-sm uppercase tracking-wider">Descargar Imagen</span>
                                </button>
                                <button
                                    onClick={handleCopy}
                                    className={`font-bold py-4 px-6 rounded-xl shadow-xl transition-all flex justify-center items-center gap-3 transform active:scale-[0.98] border ${copied ? 'bg-emerald-50 text-emerald-600 border-emerald-200' : 'bg-white hover:bg-gray-50 text-slate-700 border-gray-200'}`}
                                >
                                    {copied ? <Check className="w-5 h-5" /> : <Clipboard className="w-5 h-5" />}
                                    <span className="text-sm uppercase tracking-wider">{copied ? '¡Copiado!' : 'Copiar al Portapapeles'}</span>
                                </button>
                            </div>
                            <p className="text-center text-[10px] text-gray-400 mt-4 uppercase tracking-widest font-medium">
                                * Generado en Alta Resolución (800px)
                            </p>
                        </div>
                    </div>

                    {/* Preview Section */}
                    <div className="w-full flex flex-col items-center">
                        <div className="bg-gray-100 rounded-full px-6 py-2 mb-6 flex items-center gap-2 text-gray-500 text-xs font-bold uppercase tracking-[0.2em] shadow-inner">
                            <Share2 className="w-4 h-4" /> Vista Previa
                        </div>

                        {/* Container wrapper for horizontal scroll without breaking centering on desktop */}
                        <div className="w-full max-w-full overflow-x-auto pb-12 flex justify-start lg:justify-center px-4 md:px-0">
                            <div className="min-w-[800px] origin-top">
                                <BetPreview data={betData} ref={previewRef} />
                            </div>
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}

export default App;

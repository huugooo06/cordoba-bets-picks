import React, { useState, useRef, useEffect } from 'react';
import { Mic, MicOff, Settings, Check, Loader2, Sparkles } from 'lucide-react';
import { parseDictationWithAI, transcribeAudioWithWhisper } from '../utils/aiParser';

const VoiceDictation = ({ onDataParsed }) => {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [isParsing, setIsParsing] = useState(false);
    const [showSettings, setShowSettings] = useState(false);
    const [apiKey, setApiKey] = useState(localStorage.getItem('openai_api_key') || '');

    const mediaRecorder = useRef(null);
    const audioChunks = useRef([]);

    useEffect(() => {
        // Cleanup on unmount
        return () => {
            if (mediaRecorder.current && mediaRecorder.current.state === "recording") {
                mediaRecorder.current.stop();
            }
        };
    }, []);

    const toggleListening = async () => {
        if (isListening) {
            // Parar manual: procesar el texto y apagar
            setIsListening(false);
            if (mediaRecorder.current && mediaRecorder.current.state === "recording") {
                mediaRecorder.current.stop(); // Esto dispara el evento onstop
            }
        } else {
            // Iniciar grabación
            if (!apiKey) {
                alert("Para usar el reconocedor de voz de alta precisión Whisper, debes introducir tu API Key de OpenAI (icono de rueda dentada). Si no tienes saldo, dará error al procesar.");
                setShowSettings(true);
                return;
            }

            try {
                const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
                audioChunks.current = [];
                setTranscript('Grabando (Whisper alta precisión)...');

                // Chrome and Firefox typically support webm. Safari might need mp4. We try webm first.
                const options = { mimeType: 'audio/webm' };
                mediaRecorder.current = new MediaRecorder(stream, MediaRecorder.isTypeSupported('audio/webm') ? options : undefined);

                mediaRecorder.current.ondataavailable = (event) => {
                    if (event.data.size > 0) {
                        audioChunks.current.push(event.data);
                    }
                };

                mediaRecorder.current.onstop = async () => {
                    // Detener micrófono físico
                    stream.getTracks().forEach(track => track.stop());

                    const audioBlob = new Blob(audioChunks.current, { type: 'audio/webm' });
                    setTranscript('Enviando a Whisper...');
                    await processAudioBlob(audioBlob);
                };

                mediaRecorder.current.start();
                setIsListening(true);
            } catch (error) {
                console.error("Error accediendo al micrófono", error);
                alert("No se pudo acceder al micrófono.");
            }
        }
    };

    const processAudioBlob = async (audioBlob) => {
        setIsParsing(true);
        try {
            // 1. Transcribir Audio -> Texto (OpenAI Whisper)
            const transcribedText = await transcribeAudioWithWhisper(audioBlob, apiKey);
            setTranscript(`Entendido: "${transcribedText}"\nParseando datos...`);

            // 2. Extraer Entidades usando AI Parser -> JSON (OpenAI GPT)
            const parsedData = await parseDictationWithAI(transcribedText, apiKey);

            // 3. Rellenar Formulario
            onDataParsed(parsedData);
            setTranscript('¡Datos extraídos con éxito!');
            setTimeout(() => setTranscript(''), 3000);

        } catch (error) {
            console.error("Pipeline falló", error);
            alert(error.message || 'Error al procesar el audio.');
            setTranscript('⚠️ Revisa tu saldo en platform.openai.com');
        } finally {
            setIsParsing(false);
        }
    };

    const saveApiKey = () => {
        localStorage.setItem('openai_api_key', apiKey);
        setShowSettings(false);
    };

    return (
        <div className="mb-6 relative">
            <div className={`p-4 rounded-2xl flex items-center justify-between border transition-all ${isListening ? 'bg-emerald-50 border-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.2)]' : 'bg-slate-50 border-gray-200'}`}>
                <div className="flex-1 mr-4">
                    <div className="flex items-center gap-2 mb-1">
                        <Sparkles className={`w-4 h-4 ${isListening ? 'text-emerald-500 animate-pulse' : 'text-gray-400'}`} />
                        <h3 className="text-sm font-bold text-gray-700">Dictado IA (Whisper)</h3>
                    </div>
                    <p className={`text-xs min-h-[16px] whitespace-pre-line italic ${isListening ? 'text-emerald-600' : 'text-gray-500'}`}>
                        {transcript || (isListening ? 'Te escucho...' : 'Pulsa el micrófono, dicta y extraeré los datos usando Whisper.')}
                    </p>
                </div>

                <div className="flex items-center gap-2">
                    {isParsing ? (
                        <div className="bg-emerald-100 text-emerald-600 p-3 rounded-full flex items-center justify-center">
                            <Loader2 className="w-5 h-5 animate-spin" />
                        </div>
                    ) : (
                        <button
                            onClick={toggleListening}
                            className={`p-3 rounded-full transition-all flex items-center justify-center ${isListening
                                ? 'bg-red-100 text-red-600 hover:bg-red-200 shadow-inner'
                                : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-md hover:shadow-lg transform hover:-translate-y-0.5'
                                }`}
                        >
                            {isListening ? <MicOff className="w-5 h-5 animate-pulse" /> : <Mic className="w-5 h-5" />}
                        </button>
                    )}

                    <button
                        onClick={() => setShowSettings(!showSettings)}
                        className="p-2 text-gray-400 hover:bg-gray-200 rounded-full transition-colors"
                        title="Configurar API Key"
                    >
                        <Settings className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Modal for API Key */}
            {showSettings && (
                <div className="absolute top-full left-0 right-0 mt-2 p-4 bg-white border border-gray-200 rounded-xl shadow-xl z-50">
                    <h4 className="text-sm font-bold mb-2 text-gray-800">API Key de OpenAI</h4>
                    <p className="text-xs text-gray-500 mb-3">Necesaria para Whisper. Nota: Requiere saldo (mínimo 5$) en platform.openai.com/billing</p>
                    <div className="flex gap-2">
                        <input
                            type="password"
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-200 focus:border-emerald-500 outline-none"
                            placeholder="sk-proj-..."
                        />
                        <button
                            onClick={saveApiKey}
                            className="bg-slate-900 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 flex items-center gap-1"
                        >
                            <Check className="w-4 h-4" /> Guardar
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default VoiceDictation;

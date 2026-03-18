export const parseDictationLocal = (text) => {
    const result = {};
    let lowerText = text.toLowerCase();

    // Convertir numeros hablados
    const mapNumbers = {
        'uno': 1, 'un': 1, 'dos': 2, 'tres': 3, 'cuatro': 4, 'cinco': 5,
        'seis': 6, 'siete': 7, 'ocho': 8, 'nueve': 9, 'diez': 10, 'medio': 0.5
    };
    Object.entries(mapNumbers).forEach(([word, num]) => {
        lowerText = lowerText.replace(new RegExp(`\\b${word}\\b`, 'g'), num);
    });

    // Normalizar separadores decimales
    lowerText = lowerText.replace(/\b(?:con|coma|punto)\b/g, '.');
    lowerText = lowerText.replace(/\s*\.\s*/g, '.'); // Quitar espacios al rededor del punto: "2 . 5" -> "2.5"

    // Normalizar palabras conectoras (elimina las dobles espacios luego)
    lowerText = lowerText.replace(/\b(?:y|el|la|los|las)\b/g, ' ');

    // Palabras clave normalizadas para fallos de transcripción
    const keywordsMap = {
        odds: ['cuota', 'cota', 'quota', 'cuanta'],
        stake: ['stake', 'state', 'stick', 'estay', 'stik', 'stay', 'stage', 'estei', 'steak'],
        event: ['evento', 'partido', 'encuentro', 'juego'],
        market: ['apuesta', 'mercado', 'pronóstico', 'pronostico', 'selección', 'seleccion', 'le meto a', 'mi apuesta es'],
        competition: ['competición', 'competicion', 'liga', 'torneo', 'campeonato'],
        argument: ['argumento', 'explicación', 'explicacion', 'porque', 'por qué', 'motivo']
    };

    // Extraer Cuota explícitamente primero buscando el patrón numerico adyacente
    const oddsPattern = new RegExp(`(?:${keywordsMap.odds.join('|')})\\s*a?\\s*\\b([0-9.,]+)\\b`, 'i');
    const cuotaMatch = lowerText.match(oddsPattern);
    if (cuotaMatch) {
        result.odds = cuotaMatch[1].replace(',', '.');
        lowerText = lowerText.replace(cuotaMatch[0], ' ');
    }

    // Extraer Stake explicítamente
    const stakePattern = new RegExp(`(?:${keywordsMap.stake.join('|')})\\s*([0-9.,]+)\\b`, 'i');
    const stakeMatch = lowerText.match(stakePattern);
    if (stakeMatch) {
        result.stake = stakeMatch[1].replace(',', '.');
        lowerText = lowerText.replace(stakeMatch[0], ' ');
    }

    // Para los campos de texto libre (Evento, Mercado, etc), buscaremos la posición
    // de cada palabra clave en el string sobrante.
    let allTokens = [];
    Object.entries(keywordsMap).forEach(([key, words]) => {
        if (key === 'odds' || key === 'stake') return; // Ya procesados
        words.forEach(word => {
            const regex = new RegExp(`\\b${word}\\b`, 'i');
            const match = lowerText.match(regex);
            if (match) {
                allTokens.push({ key, word, index: match.index });
            }
        });
    });

    // Quedarnos solo con la primera aparición de cada Key para no confundir
    const uniqueTokens = [];
    const foundKeys = new Set();

    // Ordenar de izquierda a derecha
    allTokens.sort((a, b) => a.index - b.index);

    for (const token of allTokens) {
        if (!foundKeys.has(token.key)) {
            uniqueTokens.push(token);
            foundKeys.add(token.key);
        }
    }

    // Extraer el texto entre keywords
    for (let i = 0; i < uniqueTokens.length; i++) {
        const currentToken = uniqueTokens[i];
        const startIndex = currentToken.index + currentToken.word.length;

        let endIndex = lowerText.length;
        if (i + 1 < uniqueTokens.length) {
            endIndex = uniqueTokens[i + 1].index;
        }

        let extractedText = lowerText.substring(startIndex, endIndex).replace(/\s+/g, ' ').trim();

        // Limpiar articulos iniciales que sobran frecuentemente ("es", "el", "la", "al")
        extractedText = extractedText.replace(/^(es |al |a |que |de )/i, '');

        if (extractedText) {
            // Capitalizar la primera letra para que quede bonito
            extractedText = extractedText.charAt(0).toUpperCase() + extractedText.slice(1);
            result[currentToken.key] = extractedText;
        }
    }

    return result;
};

export const parseDictationWithAI = async (text, apiKey) => {
    // Si no hay API key o es inválida, usar el parser local por palabras clave automáticamente
    if (!apiKey || apiKey.trim() === '') {
        console.log("Usando parser local (sin API Key de OpenAI)");
        return parseDictationLocal(text);
    }

    try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-4o-mini',
                messages: [
                    {
                        role: 'system',
                        content: `Eres un asistente experto en apuestas deportivas. Tu objetivo es extraer datos estructurados a partir de texto hablado en español. 
Devuelve ÚNICAMENTE un objeto JSON válido sin texto adicional ni bloques de código (no uses \`\`\`json).
Las propiedades que debes intentar extraer son:
- event: El partido o evento (ej: "Real Madrid vs Barcelona").
- market: El tipo de apuesta o selección (ej: "Gana Real Madrid", "Más de 2.5 goles").
- competition: La competición (ej: "La Liga", "Champions League").
- odds: La cuota, extraída como número en formato texto con punto (ej: "1.90"). Si dicen "dos con cinco", pon "2.50".
- stake: El stake o importe, como número del 1 al 10 (ej: "2").
- argument: Si dan una razón o breve explicación, ponla aquí, si no, déjalo vacío.

Si no encuentras algún dato, usa un string vacío "".`
                    },
                    {
                        role: 'user',
                        content: text
                    }
                ],
                temperature: 0.1
            })
        });

        if (!response.ok) {
            throw new Error(`Error en la API: ${response.status}`);
        }

        const data = await response.json();
        const content = data.choices[0].message.content.trim();

        // Limpiar posible formato markdown si la IA ignora las instrucciones
        const cleanContent = content.replace(/```json/g, '').replace(/```/g, '');
        return JSON.parse(cleanContent);

    } catch (error) {
        console.error("Error al parsear con IA, intentando parser local como respaldo:", error);
        return parseDictationLocal(text);
    }
};

export const transcribeAudioWithWhisper = async (audioBlob, apiKey) => {
    if (!apiKey || apiKey.trim() === '') {
        throw new Error("Para usar el motor de voz de alta precisión necesitas configurar la API Key de OpenAI.");
    }

    const formData = new FormData();
    // Añadimos el blob con un nombre de archivo por defecto que Whisper pueda entender (webm o mp4)
    formData.append('file', audioBlob, 'audio.webm');
    formData.append('model', 'whisper-1');
    formData.append('language', 'es'); // Forzamos español para mayor precisión

    try {
        const response = await fetch('https://api.openai.com/v1/audio/transcriptions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`
                // Ojo: No ponemos Content-Type, el navegador lo configura automáticamente con el boundary del FormData
            },
            body: formData
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(`Error en Whisper API: ${errorData.error?.message || response.status}`);
        }

        const data = await response.json();
        return data.text; // Este es el texto transcrito con precisión humana
    } catch (error) {
        console.error("Error al transcribir audio con Whisper:", error);
        throw error;
    }
};

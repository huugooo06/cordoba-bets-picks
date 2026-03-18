const parseDictationLocal = (text) => {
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

    // Normalizar palabras conectoras
    lowerText = lowerText.replace(/\b(?:y|el|la|los|las)\b/g, ' ');

    const keywordsMap = {
        odds: ['cuota', 'cota', 'quota', 'cuanta'],
        stake: ['stake', 'state', 'stick', 'estay', 'stik', 'stay', 'stage', 'estei', 'steak'],
        event: ['evento', 'partido', 'encuentro', 'juego'],
        market: ['apuesta', 'mercado', 'pronóstico', 'pronostico', 'selección', 'seleccion', 'le meto a', 'mi apuesta es'],
        competition: ['competición', 'competicion', 'liga', 'torneo', 'campeonato'],
        argument: ['argumento', 'explicación', 'explicacion', 'porque', 'por qué', 'motivo']
    };

    const oddsPattern = new RegExp(`(?:${keywordsMap.odds.join('|')})\\s*a?\\s*\\b([0-9.,]+)\\b`, 'i');
    const cuotaMatch = lowerText.match(oddsPattern);
    if (cuotaMatch) {
        result.odds = cuotaMatch[1].replace(',', '.');
        lowerText = lowerText.replace(cuotaMatch[0], ' ');
    }

    const stakePattern = new RegExp(`(?:${keywordsMap.stake.join('|')})\\s*([0-9.,]+)\\b`, 'i');
    const stakeMatch = lowerText.match(stakePattern);
    if (stakeMatch) {
        result.stake = stakeMatch[1].replace(',', '.');
        lowerText = lowerText.replace(stakeMatch[0], ' ');
    }

    let allTokens = [];
    Object.entries(keywordsMap).forEach(([key, words]) => {
        if (key === 'odds' || key === 'stake') return;
        words.forEach(word => {
            const regex = new RegExp(`\\b${word}\\b`, 'i');
            const match = lowerText.match(regex);
            if (match) {
                allTokens.push({ key, word, index: match.index });
            }
        });
    });

    const uniqueTokens = [];
    const foundKeys = new Set();
    allTokens.sort((a, b) => a.index - b.index);

    for (const token of allTokens) {
        if (!foundKeys.has(token.key)) {
            uniqueTokens.push(token);
            foundKeys.add(token.key);
        }
    }

    for (let i = 0; i < uniqueTokens.length; i++) {
        const currentToken = uniqueTokens[i];
        const startIndex = currentToken.index + currentToken.word.length;

        let endIndex = lowerText.length;
        if (i + 1 < uniqueTokens.length) {
            endIndex = uniqueTokens[i + 1].index;
        }

        let extractedText = lowerText.substring(startIndex, endIndex).trim();
        extractedText = extractedText.replace(/^(es |al |a |que |de )/i, '');

        if (extractedText) {
            extractedText = extractedText.charAt(0).toUpperCase() + extractedText.slice(1);
            result[currentToken.key] = extractedText;
        }
    }

    return result;
};

const tests = [
    "evento real madrid contra osasuna torneo la liga cuota dos con cinco stake tres",
    "le meto a que gana el madrid partido madrid osasuna cuota 1.5 stake 4",
    "competicion champions league mercado mas de dos goles evento bayer contra psv",
    "apuesta gana milan stake 2 cuota 3.5",
    "mi apuesta es empate cuota 3",
    "partido españa contra italia liga uefa nations league stake diez"
];

console.log("=== TESTS ===");
tests.forEach(t => {
    console.log("Input:", t);
    console.log("Output:", parseDictationLocal(t));
    console.log("---");
});

var findSubstring = function(s, words) {
    let result = [];

    let wordLength = words[0].length;
    let totalWords = words.length;
    let totalLength = wordLength * totalWords;

    let wordMap = new Map();

    for (let word of words) {
        wordMap.set(word, (wordMap.get(word) || 0) + 1);
    }

    for (let i = 0; i <= s.length - totalLength; i++) {

        let seen = new Map();
        let j = 0;

        while (j < totalWords) {

            let word = s.substring(
                i + j * wordLength,
                i + (j + 1) * wordLength
            );

            if (!wordMap.has(word)) {
                break;
            }

            seen.set(word, (seen.get(word) || 0) + 1);

            if (seen.get(word) > wordMap.get(word)) {
                break;
            }

            j++;
        }

        if (j === totalWords) {
            result.push(i);
        }
    }

    return result;
};
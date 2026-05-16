function pigLatin(sentence) {
  const vowels = ["a", "e", "i", "o", "u"];

  const words = sentence.split(" ");

  const translatedWords = words.map(function (word) {
    let consonants = "";
    let restOfWord = "";

    if (vowels.includes(word[0].toLowerCase())) {
      return word + "ay";
    }

    for (let i = 0; i < word.length; i++) {
      let letter = word[i].toLowerCase();

      consonants += word[i];

      if (letter === "q" && word[i + 1] && word[i + 1].toLowerCase() === "u") {
        consonants += word[i + 1];
        restOfWord = word.slice(i + 2);
        break;
      }

      if (vowels.includes(word[i + 1]?.toLowerCase())) {
        restOfWord = word.slice(i + 1);
        break;
      }
    }

    return restOfWord + consonants + "ay";
  });

  return translatedWords.join(" ");
}

module.exports = pigLatin;
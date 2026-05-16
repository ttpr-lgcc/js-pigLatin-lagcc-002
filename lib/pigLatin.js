'use strict';

let pigLatin = function (str) {
  const vowels = ['a', 'e', 'i', 'o', 'u'];

  let words = str.split(' ');

  let result = words.map(function (word) {
    let firstChar = word[0].toLowerCase();

    // Rule 1: starts with vowel
    if (vowels.includes(firstChar)) {
      return word + 'ay';
    }

    // Rule 2: starts with consonant(s)
    let i = 0;

    // find first vowel index
    while (i < word.length && !vowels.includes(word[i].toLowerCase())) {
      i++;
    }

    let start = word.slice(0, i);
    let rest = word.slice(i);

    return rest + start + 'ay';
  });

  return result.join(' ');
};

module.exports = pigLatin;
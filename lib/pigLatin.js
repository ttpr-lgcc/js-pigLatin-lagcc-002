'use strict';

let pigLatin = function (english) {
  const vowels = ['a', 'e', 'i', 'o', 'u'];

  // split sentence into words
  return english
    .split(' ')
    .map(word => {
      let lowerWord = word.toLowerCase();

      // Rule 1: starts with vowel
      if (vowels.includes(lowerWord[0])) {
        return word + 'ay';
      }

      // Rule 2: starts with consonant(s)
      let index = 0;

      // find first vowel position
      while (index < lowerWord.length && !vowels.includes(lowerWord[index])) {
        index++;
      }

      // move consonant cluster to end + "ay"
      let consonantCluster = word.slice(0, index);
      let rest = word.slice(index);

      return rest + consonantCluster + 'ay';
    })
    .join(' ');
};

module.exports = pigLatin;

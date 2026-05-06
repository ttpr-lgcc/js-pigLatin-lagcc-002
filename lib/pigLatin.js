'use strict';

let pigLatin = function(english) {
  const vowels = ['a', 'e', 'i', 'o', 'u'];

  return english
    .split(' ')
    .map(word => {
      // If word starts with a vowel
      if (vowels.includes(word[0].toLowerCase())) {
        return word + 'ay';
      }

      // Find index of first vowel
      let index = 0;

      while (
        index < word.length &&
        !vowels.includes(word[index].toLowerCase())
      ) {
        index++;
      }

      // Move consonants to the end and add "ay"
      return word.slice(index) + word.slice(0, index) + 'ay';
    })
    .join(' ');
};

module.exports = pigLatin;
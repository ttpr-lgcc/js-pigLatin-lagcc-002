'use strict';

let pigLatin = function(english){

  const vowels = ['a', 'e', 'i', 'o', 'u'];

  return english
    .split(" ")
    .map(word => {

      word = word.toLowerCase();

      // starts with vowel
      if (vowels.includes(word[0])) {
        return word + "ay";
      }

      let index = 0;

      // treat "qu" as one consonant cluster
      while (
        index < word.length &&
        !vowels.includes(word[index])
      ) {

        if (word[index] === 'q' && word[index + 1] === 'u') {
          index += 2;
          break;
        }

        index++;
      }

      return word.slice(index) + word.slice(0, index) + "ay";

    })
    .join(" ");
};

module.exports = pigLatin;
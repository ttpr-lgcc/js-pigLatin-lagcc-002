'use strict';

let pigLatin = function(english) {

  return english.split(' ').map(word => {

    // starts with vowel
    if (/^[aeiou]/.test(word)) {
      return word + 'ay';
    }

    // consonant cluster including qu
    let cluster = '';

    while (!/^[aeiou]/.test(word)) {

      if (word.startsWith('qu')) {
        cluster += 'qu';
        word = word.slice(2);
      } else {
        cluster += word[0];
        word = word.slice(1);

        // handles consonant + qu (like square)
        if (word.startsWith('qu')) {
          cluster += 'qu';
          word = word.slice(2);
        }
      }
    }

    return word + cluster + 'ay';

  }).join(' ');
};

module.exports = pigLatin;
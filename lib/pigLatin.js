'use strict';

let pigLatin = function (english) {

  english = english.toLowerCase();

  return english.split(' ').map(function (word) {

    let i = 0;

    while (
      word[i] !== 'a' &&
      word[i] !== 'e' &&
      word[i] !== 'i' &&
      word[i] !== 'o' &&
      word[i] !== 'u'
    ) {
      if (word.slice(i, i + 2) === "qu") {
        i += 2;
      } else {
        i++;
      }
    }

    return word.slice(i) + word.slice(0, i) + "ay";

  }).join(' ');

};

module.exports = pigLatin;
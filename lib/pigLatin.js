'use strict';

let pigLatin = function(english){
  // implement your solution here!
  let vowels = ['a', 'e', 'i', 'o', 'u'];
  return english.split(" ").map(word => {
    for (let i = 0; i < word.length; i++) {
      if (word.slice(i, i+2) === "qu") {
        return word.slice(i + 2) + word.slice(0, i+2) + "ay";
      }
      if (vowels.includes(word[i])) {
        return word.slice(i, word.length) + word.slice(0, i) + "ay";
      }
    }
  }).join(" ");

};

module.exports = pigLatin;
'use strict';

let pigLatin = function(english){
  // implement your solution here!
  const vowels = "aeiouAEIOU"

  return english.split(" ").map(word => {

    if (vowels.includes(word[0])){
      return word + "ay"
    }

    for (let i = 0; i < word.length; i++) {

      if (word[i] === "q" && word[i + 1] === "u") {
        return word.slice(i + 2) + word.slice(0, i + 2) + "ay";
      }

      if (vowels.includes(word[i])){
        return word.slice(i) + word.slice(0, i) + "ay"
      } 
    }

    return word + "ay";

  }).join(" ")

  

  

};

module.exports = pigLatin;
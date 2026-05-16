'use strict';

let pigLatin = function(english){
  // implement your solution here!
  const vowel=/^[aeiou]/i;

    return english
    .split(" ")
    .map(word => {
      if (vowel.test(word)) {
        return word + 'ay';
      }

      const consonant  = word.match(/^(qu|squ|[^aeiou]+)/i)[0];
      return word.slice(consonant.length) + consonant + 'ay';
    })
    .join(" "); 
};

  let words='ueenqay';
  console.log(pigLatin(words))

module.exports = pigLatin;
'use strict';

let pigLatin = function(english){
  // implement your solution here!
  var result = "";

  let word_list = english.split(" ");
  let result_list = [];

  for (let word of word_list)
  {
    var i = 0; 
    var word_result = "";
    for(i = 0; i < word.length; i++)
    {
      let char = word[i].toLowerCase();
      if(char == "a" || char == "e"|| char == "i" || char == "o"|| char == "u")
      {
        // Handle the "qu" edge case: treat "u" as a consonant if preceded by "q"
        if (char === "u" && i > 0 && word[i - 1].toLowerCase() === "q") {
          // Do nothing, let it treat 'u' as a consonant.
        } else {
          break;
        }
      }
      word_result = word_result + word[i];
    }
    word_result = word.slice(i, word.length) + word_result + "ay";
    result_list.push(word_result)
  }
  result = result_list.join(" ");
  return result
};

module.exports = pigLatin;
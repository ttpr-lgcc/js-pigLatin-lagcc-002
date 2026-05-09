'use strict';

let pigLatin = function(english){
  let result = "";
  let words = english.split(" ");
  
  for(let w = 0; w < words.length; w++){
    let word = words[w];
    let copy = "";
    let consonant = "";
    
    if(word.length === 0) continue;
    
    if(word[0] === "a" || word[0] === "A" ||
       word[0] === "e" || word[0] === "E" ||
       word[0] === "i" || word[0] === "I" ||
       word[0] === "o" || word[0] === "O" ||
       word[0] === "u" || word[0] === "U")
    {
      copy = word + "ay";
    }
    else{
      consonant = "";
      for(let k = 0; k < word.length; k++){
        if(word[k] !== "a" && word[k] !== "A" &&
           word[k] !== "e" && word[k] !== "E" &&
           word[k] !== "i" && word[k] !== "I" &&
           word[k] !== "o" && word[k] !== "O" &&
           word[k] !== "u" && word[k] !== "U"){
          consonant += word[k];
          if(word[k] === 'q' && k + 1 < word.length && word[k + 1] === 'u'){
            consonant += word[k + 1];
            k++;
          }
        }
        else break;
      }
      
      copy = "";
      for(let n = consonant.length; n < word.length; n++){
        copy += word[n];
      }
      copy = copy + consonant + "ay";
    }
    
    if(result.length > 0){
      result += " " + copy;
    } else {
      result += copy;
    }
  }
  
  return result;
};

module.exports = pigLatin;
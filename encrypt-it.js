/*
 * Starter file 
 */
(function() {
  "use strict";

  /**
   * The starting point in our program, setting up a listener
   * for the "load" event on the window, signalling the HTML DOM has been constructed
   * on the page. When this event occurs, the attached function (init) will be called.
   */
  window.addEventListener("load", init);

  /**
   * TODO: Write a function comment using JSDoc.
   */
  function init() {
    let encryptBtn = document.getElementById("encrypt-it");
    encryptBtn.addEventListener("click", handleClick);

    let resetBtn = document.getElementById("reset");
    resetBtn.addEventListener("click", handleReset);
  }

  // Add any other functions in this area (you should not implement your
  // entire program in the init function, for similar reasons that
  // you shouldn't write an entire Java program in the main method).

  function handleClick() {
    let inputText = document.getElementById("input-text").value;
    let encryptedText = shiftCipher(inputText);
    let resultParagraph = document.getElementById("result");
    resultParagraph.textContent = encryptedText;
  }

  //clear input text area
  function handleReset() {
    let inputText = document.getElementById("input-text");
    inputText.value = "";
  }

  //shift cipher function
  function shiftCipher(text) {
    text = text.toLowerCase();
    let result = "";             
    for (let i = 0; i < text.length; i++) {
      let char = text[i];
      if (char >= 'a' && char <= 'z') {
        //shift lowercase letters
        let shiftedChar = String.fromCharCode(((char.charCodeAt(0) - 97 + 1) % 26) + 97);
        result += shiftedChar;
      } else {
        result += char;
      } 
    }
    return result;
  }
})();

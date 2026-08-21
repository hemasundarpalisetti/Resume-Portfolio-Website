// script .js

// Typing Effect

const typing = document.getElementById("typing");

const words = [
  "Web Developer",
  "AI/ML Learner",
  "Engineering Student",
  "2nd year at SRI SIVANI COLLEGE OF ENGINEERING",
  "branch AI&ML",
];

let wordIndex = 0;
let charIndex = 0;

function typeEffect(){

  if(charIndex < words[wordIndex].length){

    typing.textContent += words[wordIndex][charIndex];

    charIndex++;

    setTimeout(typeEffect,150);

  }else{

    setTimeout(eraseEffect,1500);
  }
}

function eraseEffect(){

  if(charIndex > 0){

    typing.textContent =
    words[wordIndex].substring(0,charIndex-1);

    charIndex--;

    setTimeout(eraseEffect,100);

  }else{

    wordIndex++;

    if(wordIndex >= words.length){
      wordIndex = 0;
    }

    setTimeout(typeEffect,300);
  }
}

typeEffect();


// Dark Mode

const themeBtn = document.getElementById("theme-btn");

themeBtn.onclick = () => {
  document.body.classList.toggle("light");
};
"use strict";

const colorBox = document.getElementById("color-box");
const changeBtn = document.getElementById("change-color-btn");

function getRandomColor() {
  let red = Math.floor(Math.random() * 256);
  let green = Math.floor(Math.random() * 256);
  let blue = Math.floor(Math.random() * 256);

  return (colorBox.style.backgroundColor = `rgb(${red}, ${green}, ${blue})`);
}

changeBtn.addEventListener("click", getRandomColor);

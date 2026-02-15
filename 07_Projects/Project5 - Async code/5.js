// generate a random color
const randomColor = function (params) {
  const hex = '0123456789ABCDEF';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += hex[Math.floor(Math.random() * 16)];//It's an array 
  }
  return color;
};
let intervalID;
const startChangingColor = function () {
    if(!intervalID){
        intervalID = setInterval(changeBgColor,2000)
    }

  function changeBgColor() {
    document.body.style.backgroundColor = randomColor();
  }
};
const stopChangingColor = function () {
  clearInterval(intervalID);
  intervalID = null;// Dereferncing
};

console.log(Math.floor(Math.random() * 16)); // bcz hex, and zero included so no need to add to +1
document.querySelector('#start').addEventListener('click', startChangingColor);
document.querySelector('#stop').addEventListener('click', stopChangingColor);

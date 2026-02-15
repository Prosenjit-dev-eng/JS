// to select all the boxes
const buttons = document.querySelectorAll('.button');
console.log(buttons);
const body = document.querySelector('body');

buttons.forEach(function (button) {
  console.log(button);
  // Event
  button.addEventListener('click', function (e) {
    console.log(e);
    console.log(e.target); // Will print the <button> that was clicked
    if (e.target.id === 'grey') {
      body.style.backgroundColor = e.target.id; //or grey can be written inspite of id
    }

    if (e.target.id === 'white') {
      body.style.backgroundColor = e.target.id; //or white can be written inspite of id
    }
    if (e.target.id === 'blue') {
      body.style.backgroundColor = e.target.id; //or blue can be written inspite of id
    }
    if (e.target.id === 'yellow') {
      body.style.backgroundColor = e.target.id; //or yellow can be written inspite of id
    }
  });
});

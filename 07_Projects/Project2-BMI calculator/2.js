const form = document.querySelector('form'); // it's meant the form, which is written aside
// <form>

// If we write height & weight here, it returns empty values
form.addEventListener('submit', function (e) {
  // Prevent the form from refreshing on submit
  e.preventDefault();
  const height = parseInt(document.querySelector('#height').value);
  const weight = parseInt(document.querySelector('#weight').value);

  const result = document.querySelector('#result');

  const guide = document.querySelector('.guide');

  if (height === '' || height < 0 || isNaN(height)) {
    results.innerHTML = `Please give a valid height ${height}`;
  } else if (weight === '' || weight < 0 || isNaN(weight)) {
    results.innerHTML = `Please give a valid weight ${weight}`;
  } else {
    const bmi = (weight / ((height * height) / 10000)).toFixed(2);
    results.innerHTML = `<span>${bmi}</span>`;
    // This BMI returns a string also, it should convert into an integer
    const bmi_val = parseFloat(bmi); // => this return an integer
    if (bmi_val < 18.6) {
      guide.innerHTML = 'Under weight';
    } else if (bmi_val >= 18.6 && bmi_val <= 24.9) {
      guide.innerHTML = 'Normal Range';
    } else {
      guide.innerHTML = 'Gretar than 24.9';
    }
  }
});

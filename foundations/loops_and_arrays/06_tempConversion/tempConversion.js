const convertToCelsius = function(fah) {
  fah = (fah - 32) * (5/9);
  fah = Math.round(fah * 10) / 10;
  return fah;
};

const convertToFahrenheit = function(cel) {
  cel = (cel * (9/5) + 32);
  cel = Math.round(cel * 10) / 10;
  return cel;
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};

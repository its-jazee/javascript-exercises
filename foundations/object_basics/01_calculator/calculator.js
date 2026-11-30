const add = function(a,b) {
	return a + b;
};

const subtract = function(a,b) {
	return a - b;
};

const sum = function(arr) {
	let sum = 0;
  for (const arrs of arr)
    sum += arrs;

  return sum;
};

const multiply = function(arr) {
  let mul = 1;
  for (const arrs of arr)
    mul *= arrs;

  return mul;
};

const power = function(a,b) {
  return a**b;
};

const factorial = function(a) {
  let factorial = 1;
	// while(a !== 0){
  //   factorial * a;
  //   a - 1;
  // }
  
  for(let i = a; i > 0; i--){
    factorial *= i;
  }
  
  return factorial;
};

// Do not edit below this line
module.exports = {
  add,
  subtract,
  sum,
  multiply,
  power,
  factorial
};

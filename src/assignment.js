// 1
function sumOfNumbersTo(destination) {
  let sum = 0;
  for (let i = 1; i <= destination; i++) {
    sum += i;
  }
  return sum;
}

// 2
function evenNumbersWithin(destination) {
  let arrayOfEvenNumbers = [];
  let sum = 0;

  for (let i = 0; i <= destination; i++) {
    if (i % 2 === 0) {
      arrayOfEvenNumbers.push(i);
      sum += i;
    }
  }

  return {
    count: arrayOfEvenNumbers.length,
    sum: sum,
    arrayOfEvenNumbers: arrayOfEvenNumbers,
  };
}

// 3
function celsiusToFahrenheit(celsiusArray) {
  let result = [];

  for (let i = 0; i < celsiusArray.length; i++) {
    let fahrenheit = (celsiusArray[i] * 9) / 5 + 32;
    result.push(Math.trunc(fahrenheit));
  }

  return result;
}

// 4
function oddNumbersWithin(destination) {
  let arrayOfOddNumbers = [];
  let sum = 0;

  for (let i = 0; i <= destination; i++) {
    if (i % 2 !== 0) {
      arrayOfOddNumbers.push(i);
      sum += i;
    }
  }

  return {
    count: arrayOfOddNumbers.length,
    sum: sum,
    arrayOfOddNumbers: arrayOfOddNumbers,
  };
}

// 5
function findMultiples(numbers, factor) {
  let multiples = [];
  let sum = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] % factor === 0) {
      multiples.push(numbers[i]);
      sum += numbers[i];
    }
  }

  return {
    count: multiples.length,
    sum: sum,
    multiples: multiples,
  };
}

// 6
function calculateFactorials(numbers) {
  let result = [];

  for (let i = 0; i < numbers.length; i++) {
    let n = numbers[i];

    if (n < 0) {
      result.push(0);
      continue;
    }

    if (n === 0) {
      result.push(1);
      continue;
    }

    let factorial = 1;
    for (let j = 1; j <= n; j++) {
      factorial *= j;
    }

    result.push(factorial);
  }

  return result;
}

// 7
function findPrimeNumbers(numbers) {
  function isPrime(num) {
    if (num <= 1) return false;
    if (num === 2) return true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false;
    }
    return true;
  }

  let primes = [];
  let sum = 0;

  for (let i = 0; i < numbers.length; i++) {
    if (isPrime(numbers[i])) {
      primes.push(numbers[i]);
      sum += numbers[i];
    }
  }

  return {
    count: primes.length,
    sum: sum,
    primes: primes,
  };
}

// 8
function doubleTheValues(numbers) {
  let result = [];

  for (let i = 0; i < numbers.length; i++) {
    result.push(numbers[i] * 2);
  }

  return result;
}

export {
  sumOfNumbersTo,
  evenNumbersWithin,
  celsiusToFahrenheit,
  oddNumbersWithin,
  findMultiples,
  calculateFactorials,
  findPrimeNumbers,
  doubleTheValues
};


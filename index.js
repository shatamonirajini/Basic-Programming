function checkPrime(num) {
    if (num <= 1) {
        console.log(num + " is not a prime number");
        return;
    }

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            console.log(num + " is not a prime number");
            return;
        }
    }

    console.log(num + " is a prime number");
}

checkPrime(5);   // Prime
checkPrime(10);  // Not prime
  
function checkEvenOdd(num) {
    if (num % 2 === 0) {
        console.log(num + " is an even number");
    } else {
        console.log(num + " is an odd number");
    }   
}
checkEvenOdd(4);  // Even
checkEvenOdd(7);  // Odd
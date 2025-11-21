process.stdin.on("data", (chunk) => {
//   console.log(getPrimeFactorization(chunk.toString()));
//   console.log(primeFactorizationInExponent(chunk.toString()));
//   console.log(getDistinctPrimeFactor(chunk.toString()));
  console.log(isNumPowerful(chunk.toString()));
});

// 1. Find the Prime Factorization (Return as an Array)
function getPrimeFactorization(input) {
  const num = parseInt(input);
  const arr = [];
  let copy = num;
  let mult = 1;
function isPrime(i){
     let prime = true;
        for (let j = 2; j <= Math.sqrt(i); j++) { //is factor prime
          if (i % j == 0) prime = false;
        }
        if (prime) {
          mult*=i // multiplication of prime factor for each 'copy' varible
          arr.push(i);//if yes than push in arr
        }
}
  while (copy > 3) {
    for (let i = 2; i <= Math.sqrt(copy); i++) {
      if (copy % i == 0) {
       isPrime(i)
       isPrime(copy/i)
      }
    }
    copy = copy/mult;
    mult=1
  }
  if(copy==2 || copy == 3) arr.push(copy)
  return arr.sort();
}

// 2.Factorization in Exponent Form
function primeFactorizationInExponent(input) {
  const num = parseInt(input);
  const obj={}
  let copy = num;
  let mult = 1;
function isPrime(i){
     let prime = true;
        for (let j = 2; j <= Math.sqrt(i); j++) { //is factor prime
          if (i % j == 0) prime = false;
        }
        if (prime) {
          mult*=i // multiplication of prime factor for each 'copy' varible
          obj[i]=obj[i]?++obj[i]:1
        }
}
  while (copy > 3) {
    for (let i = 2; i <= Math.sqrt(copy); i++) {
      if (copy % i == 0) {
       isPrime(i)
       isPrime(copy/i)
      }
    }
    copy = copy/mult;
    mult=1
  }
  if(copy==2 || copy == 3) obj[copy]=obj[copy]?++obj[copy]:1
  let arr=[]
  Object.entries(obj).forEach((entry)=>{
    let [key,value]=entry
    arr.push(`${key}^${value}`)
  })
  return arr.join(' X ')
}

// 3.Distinct Prime Factor Count
function getDistinctPrimeFactor(input) {
  const num = parseInt(input);
  let count=0
function isPrime(i){
     let prime = true;
     for (let j = 2; j <= Math.sqrt(i); j++) { //is factor prime
        if (i % j == 0) prime = false;
    }
    if(prime) count++  
}
if(num==2 || num == 3) return 1
 for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i == 0) {
       isPrime(i)
       isPrime(num/i)
      }
 }
  
  return count
}

//4.Check if a Number Is a Powerful Number
function isNumPowerful(input) {
  const num = parseInt(input);
  const obj={}
  let copy = num;
  let mult = 1;
function isPrime(i){
     let prime = true;
        for (let j = 2; j <= Math.sqrt(i); j++) { //is factor prime
          if (i % j == 0) prime = false;
        }
        if (prime) {
          mult*=i // multiplication of prime factor for each 'copy' varible
          obj[i]=obj[i]?++obj[i]:1
        }
}
  while (copy > 3) {
    for (let i = 2; i <= Math.sqrt(copy); i++) {
      if (copy % i == 0) {
       isPrime(i)
       isPrime(copy/i)
      }
    }
    copy = copy/mult;
    mult=1
  }
  if(copy==2 || copy == 3) obj[copy]=obj[copy]?++obj[copy]:1
let powerful=true
  Object.values(obj).forEach((value)=>{
   if(value<2) powerful=false
  })
  return powerful
}

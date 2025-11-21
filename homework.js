process.stdin.on("data", (chunk) => {
  //   console.log(productOfDistinctPrimeNum(chunk.toString()));
  //   console.log(isSquareFree(chunk.toString()));
  //   console.log(isSmithNumber(chunk.toString()));
  //   console.log(isUglyNumber(chunk.toString()));
  //   console.log(isKaprekarNumber(chunk.toString()));
  console.log(baseConversion(chunk.toString()));
  // console.log(swapping(...chunk.toString().split(' ')));
});

// 1. Find the Product of All Distinct Prime Factors
function productOfDistinctPrimeNum(input) {
  const num = parseInt(input);
  let product = 1;
  function isPrime(i) {
    let prime = true;
    for (let j = 2; j <= Math.sqrt(i); j++) {
      //is factor prime
      if (i % j == 0) prime = false;
    }
    if (prime) product *= i;
  }
  if (num == 2 || num == 3) return 1;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i == 0) {
      isPrime(i);
      isPrime(num / i);
    }
  }

  return product;
}

// 2. Check if a Number Is a Square-Free Number
function isSquareFree(input) {
  const num = parseInt(input);
  let product = 1;
  function isPrime(i) {
    let prime = true;
    for (let j = 2; j <= Math.sqrt(i); j++) {
      //is factor prime
      if (i % j == 0) prime = false;
    }
    if (prime) product *= i;
  }
  if (num == 2 || num == 3) return 1;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i == 0) {
      isPrime(i);
      isPrime(num / i);
    }
  }

  return product / num == 1 ? "Square-Free" : "Not sq-free";
}

// 3.Check if a Number Is a Smith Number
function isSmithNumber(input) {
  const num = parseInt(input);
  const arr = [];
  let copy = num;
  let mult = 1;
  function isPrime(i) {
    if (i === 1) return;
    let prime = true;
    for (let j = 2; j <= Math.sqrt(i); j++) {
      if (i % j == 0) prime = false;
    }
    if (prime) {
      mult *= i;
      arr.push(i);
    }
  }
  while (copy > 1) {
    for (let i = 1; i <= Math.sqrt(copy); i++) {
      if (copy % i == 0) {
        isPrime(i);
        isPrime(copy / i);
      }
    }
    copy = copy / mult;
    mult = 1;
  }
  let sum1 = 0;
  let sum2 = 0;
  let str = `${num}`;
  str.split("").forEach((digit) => (sum1 += parseInt(digit)));
  arr
    .join("")
    .split("")
    .forEach((digit) => (sum2 += parseInt(digit)));
  return sum1 === sum2 ? "Smith Number" : "Not a smith num";
}

// 4.Check if a Number Is an Ugly Number
function isUglyNumber(input) {
  const num = parseInt(input);
  let arr = [];
  let mult = 1;
  function isPrime(i) {
    if (i === 1) return;
    let prime = true;
    for (let j = 2; j <= Math.sqrt(i); j++) {
      if (i % j == 0) prime = false;
    }
    if (prime) {
      mult *= i;
      arr.push(i);
    }
  }
  for (let i = 1; i <= Math.sqrt(num); i++) {
    if (num % i == 0) {
      isPrime(i);
      isPrime(num / i);
    }
  }
  return num / mult > 1 || arr.filter((digit) => digit > 5).length >= 1
    ? "Not a ugly num"
    : "UGLY NUMBER";
}

// 5. Check if a Number Is a Kaprekar Number
function isKaprekarNumber(input) {
  const num = parseInt(input);
  let square = num ** 2;
  let num1 = square;
  let num2 = 0;
  let i = 0;
  while (num1 > 0) {
    num2 = num2 + (num1 % 10) * 10 ** i;
    num1 = Math.floor(num1 / 10);
    i++;
    if (num1 + num2 === num) return "KAPREKAR NUMBER";
  }
  return "Not a kp";
}

// 5. Check if a Number Is a Happy Number
function isHappyNumber(input) {
  const num = parseInt(input);
  let num1 = num;
//   let sum = 0;
  let i = 0;
//   while (num1 > 9) { //yaha sum>9 nhi krskte kyuki next loop start hone s phle hi ham sum ko zero assign kr de rhe
    
//     while (num1 > 0) {
//       sum += num1 % 10;
//       num1 = Math.floor(num1 / 10);
//     }
//     num1 = sum;
//     sum = 0;
//   }
//   return num1 == 1 ? "Happy Number" : "Not a happy num";

let sum=num
  while (sum > 9) { //yaha kr skte kyuki next start hone k baad sum ko 0 assign kr rhe lekin fir let sum=num krna parega loop m enter hone k liye
      sum = 0;   
    while (num1 > 0) { //adding each digit of number (isko sum.split('').reduce krke v kr skte the)
      sum += num1 % 10;
      num1 = Math.floor(num1 / 10);
    }
    num1 = sum;
  }
  return sum == 1 ? "Happy Number" : "Not a happy num";
}

// 7. Number Base Conversion (Any Base to Any Base)
function baseConversion(input){
    let [num,fromBase,toBase]=input.split(' ')
    const obj1={10:'a',11:'b',12:'c',13:'d',14:'e',15:'f',16:'g',17:'h',18:'i',19:'j',20:'k',21:'l',22:'m',23:'n',24:'o'}
    const obj2={}
    Object.keys(obj1).forEach(key=>{
      obj2[obj1[key]]=key
    })
    let number
    number=parseInt(num)
    // if(!number){
    //   num.split(' ').map(digit=>{
    //     if(parseInt(digit))
    //       return digit
    //   })
    // }
    fromBase=parseInt(fromBase)
    toBase=parseInt(toBase)
    let i=0
    let numCopy=number
    let numInBase10=0
    let numInToBase=''
  if(fromBase!=10){
    // while(numCopy>0){
    //   numInBase10+=(numCopy%10)*(fromBase**i)
    //   numCopy=Math.floor(numCopy/10)
    //   i++
    // }
    num.split('').map((digit,j)=>{
      if(parseInt(digit))
        numInBase10+=parseInt(digit)*(fromBase**j)
      else
        numInBase10+=obj2[digit]*(fromBase**j)
    })
  }
  else
    numInBase10=number

console.log(numInBase10);
  numCopy=numInBase10
  let remainder
  
  while(numCopy>=1){
    remainder=(numCopy%toBase)
    
    if(remainder<=9)
    numInToBase=remainder+numInToBase
    else
    numInToBase=obj[remainder]+numInToBase
    numCopy=Math.floor(numCopy/toBase)

  }
  
    return numInToBase
}
// 8. Swap Variable without using third variable
function swapping(a,b){
     a=parseInt(a)
     b=parseInt(b)
  a=a+b
  b=a-b
  a=a-b
  return {a,b}
}






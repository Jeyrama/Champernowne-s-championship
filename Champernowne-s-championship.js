/*
Ho ho! So you think you know integers, do you? 
Well then, young wizard, tell us what the Nth digit of the Champernowne constant is!
The constant proceeds like this: 0.12345678910111213141516...
I hope you see the pattern!
Conjure a function that will accept an integer, n, 
and return the (one-indexed) nth digit of Champernowne's constant. Can you get it to run in constant time?

For example:
  n = 1 should return 0 (the very first digit)
  n = 2 should return 1 (we ignore the period character since it's not a digit!)
  n = 20 should return 4 (that's the 4 in the number 14, 20th in sequence)
  For any invalid values, such as 0 and below, or non-integers, return... NaN!
  I hope (for your sake) that you've been practicing your mathemagical spells, 
  because a naïve solution will not be fast enough to compete in this championship!
  Invoke with precision, and be wary of rounding errors in the realms of enormity!
*/


// Solution

function champernowneDigit(n) {
  // it's only one integer; how hard can it be?
  if(!(Number.isInteger(n)&&n>0)) return NaN
  let total = 10, i = 1;  
  while(total<n){ i++; total += 9*(10**(i-1))*(i)}
  let a = 10**i-1-Math.floor((total-n)/i)
  a = a.toString();
  return parseInt(a[a.length-1-(total-n)%i])
}


// or

const getDigit = n => {
  let len = 1;
  let count = 9;
  let start = 1;

  while (n > len * count) {
    n -= len * count;
    len += 1;
    count *= 10;
    start *= 10;
  }
  const number = (start + Math.floor(n/len)).toString();
  return +number[n % len];
}
const champernowneDigit = n => Number.isInteger(n) ? getDigit(n - 2) : NaN;
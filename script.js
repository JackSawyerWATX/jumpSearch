const fs = require('fs');

// Read file and convert to an array of numbers
const data = fs.readFileSync('numbers.txt', 'utf-8');
const arr = data.split(',').map(Number);

function jumpSearch(arr, x, n) {
  let step = Math.floor(Math.sqrt(n));
  let prev = 0;

  while (Math.min(step, n) - 1 < n && arr[Math.min(step, n) - 1] < x) {
    prev = step;
    step += Math.floor(Math.sqrt(n));
    if (prev >= n) return -1;
  }

  while (arr[prev] < x) {
    prev++;
    if (prev === Math.min(step, n)) return -1;
  }

  if (arr[prev] === x) return prev;
  return -1;
}

let x = 50000; // number to search for
let n = arr.length;

let index = jumpSearch(arr, x, n);
console.log(`Number ${x} is at index ${index}`);

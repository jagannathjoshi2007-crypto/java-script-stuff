let numbers = [10, 20, 30, 40, 50];

let largest = numbers[0];
let smallest = numbers[0];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] > largest) {
        largest = numbers[i];
    }

    if (numbers[i] < smallest) {
        smallest = numbers[i];
    }

    sum = sum + numbers[i];
}

let average = sum / numbers.length;

console.log("Largest:", largest);
console.log("Smallest:", smallest);
console.log("Sum:", sum);
console.log("Average:", average);

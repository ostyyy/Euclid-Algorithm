function euclid(a, b) {
    while (b !== 0) {
        [a, b] = [b, a % b];
    }
    return a;
}

function euclidRecursive(a, b) {
    if (b === 0) {
        return a;
    }
    return euclidRecursive(b, a % b);
}

const num1 = Math.floor(Math.random() * 10000) + 1;
const num2 = Math.floor(Math.random() * 10000) + 1;

console.log(`---> Numbers: 
    a = ${num1}, b = ${num2}\n`);

console.time(`Test Euclid: `);
const result1 = euclid(num1, num2);
console.timeEnd(`Test Euclid: `);
console.log(result1);
console.log('<---------------------------------->');

console.time('Test Euclid recursive: ');
const result2 = euclidRecursive(num1, num2);
console.timeEnd('Test Euclid recursive: ');
console.log(result2);

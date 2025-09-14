const readline = require('readline-sync');
let SelectedOperation;

function getAbsoluteValue(num) {
    return num < 0 ? -num : num;
}
console.log(getAbsoluteValue(-42));

function power(base, exponent) {
    return Math.pow(base, exponent);
}
console.log(power(2, 3));

function calculateSquareRoot(num) {
    return Math.sqrt(num);
}
console.log(calculateSquareRoot(25));

function findMinMax(numbers) {
    if (!Array.isArray(numbers) || numbers.length === 0) {
        return { min: null, max: null };
    }

    const min = Math.min(...numbers);
    const max = Math.max(...numbers);

    return { min, max };
}

const values = [42, 7, 19, -5, 88, 0];
const result = findMinMax(values);
console.log(`Smallest: ${result.min}, Largest: ${result.max}`);

function getRandomInteger(min, max) {

    return Math.floor(Math.random() * (max - min + 1)) + min;
}
console.log(getRandomInteger(1, 10));

function roundToDecimalPlaces(num, decimalPlaces) {
    if (typeof num !== 'number' || typeof decimalPlaces !== 'number' || decimalPlaces < 0) {
        throw new Error('Invalid input: provide a number and a non-negative decimalPlaces value.');
    }
    const factor = Math.pow(10, decimalPlaces);
    return Math.round(num * factor) / factor;
}
console.log(roundToDecimalPlaces(3.14159, 2));

function performOperation(selected) {
    
    if (selected === 1) {
        let number = readline.questionInt("Enter that number to find Absolute Value : ");
        console.log(getAbsoluteValue(number));
        console.log("\n\n");
        displayCalcOperations();
    }
    else if (selected === 2) {
        let number = readline.questionInt("Enter that number to find Power Value : ");
        console.log(power(number));
        console.log("\n\n");
        displayCalcOperations();

    }
    else if (selected === 3) {

        let number = readline.questionInt("Enter that number to find Absolute Value : ");
        console.log(getAbsoluteValue(number));
        console.log("\n\n");
        displayCalcOperations();
    }
    else if (selected === 4) {

        let number = readline.questionInt("Enter that number to find Absolute Value : ");
        console.log(getAbsoluteValue(number));
        console.log("\n\n");
        displayCalcOperations();
    }
    else if (selected === 5) {
        let number = readline.questionInt("Enter that number to find Absolute Value : ");
        console.log(getAbsoluteValue(number));
        console.log("\n\n");
        displayCalcOperations();

    }
    else if (selected === 6) {
let number = readline.questionInt("Enter that number to find Absolute Value : ");
        console.log(getAbsoluteValue(number));
        console.log("\n\n");
        displayCalcOperations();
    }
    else {
        console.log("Enter correct available option : ")
        displayCalcOperations();
    }
}

function displayCalcOperations() {
    console.log(`
    Available Operations are 
    1. Absolute Value Calculation
    2. Power Calculation
    3. Square Root Finder
    4. Maximum and Minimum Finder
    5. Random Number Generator
    6. Custom Rounding    
    `)
    return readline.questionInt("Select an Operation to perform and enter that number : ");
}

console.log("Welcome to Calculator Operations. ");
SelectedOperation = displayCalcOperations();
performOperation(SelectedOperation);


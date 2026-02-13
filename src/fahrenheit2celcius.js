// input

export function fahrenheit2celcius(fahrenheit = 32) {
    const celcius = (fahrenheit - 32) * (5 / 9);
    return Math.round(celcius * 100) / 100;
}

// developer test
if (typeof import.meta !== 'undefined' && import.meta.main) {
    console.log(`fahrenheit2celcius(32) returns ${fahrenheit2celcius(32)}`);
    console.log(`fahrenheit2celcius(212) returns ${fahrenheit2celcius(212)}`);
}
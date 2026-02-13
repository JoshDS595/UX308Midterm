// input
export function coins(nickels = 0, dimes = 0, quarters = 0, loonies = 0, toonies = 0) {
	const nickel = 0.05;
	const dime = 0.10;
	const quarter = 0.25;
	const loonie = 1.00;
	const toonie = 2.00;

	const total = (nickels * nickel) +
								(dimes * dime) +
								(quarters * quarter) +
								(loonies * loonie) +
								(toonies * toonie);

	return Math.round(total * 100) / 100;

}
	// developer test
	if (typeof import.meta !== 'undefined' && import.meta.main) {
		console.log(`your total amount of coins is ${coins(1, 2, 3, 4, 5)}`);
	}

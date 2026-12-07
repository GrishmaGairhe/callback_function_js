
const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function onPrime(num) {
    console.log(`Success: ${num} is a prime number.`);
}

function onComposite(num) {
    console.log(`Failure: ${num} is a composite number.`);
}

function onInvalid() {
    console.log("Invalid input. Please enter an integer greater than 1.");
}

function onFinish() {
    console.log("Process completed!");
}

function checkPrime(num) {
    let isPrime = true;

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }

    if (isPrime === true) {
        return true;
    } else {
        return false;
    }
}

function main(onPrime, onComposite, onInvalid, onFinish) {
    rl.question("Enter a number: ", (answer) => {
        const num = Number(answer);

        if (!Number.isInteger(num) || num <= 1) {
            onInvalid();
            rl.close();
        } else {
            let count = 0;

            const intervalId = setInterval(() => {
                count++;

                console.log(`\nAttempt ${count}/15`);

                if (checkPrime(num)) {
                    onPrime(num);
                } else {
                    onComposite(num);
                }

                if (count === 15) {
                    clearInterval(intervalId);

                    console.log("\nAll 15 attempts completed.");

                    setTimeout(() => {
                        onFinish();
                        rl.close();
                    }, 7000);
                }
            }, 10000);
        }
    });
}

main(onPrime, onComposite, onInvalid, onFinish);

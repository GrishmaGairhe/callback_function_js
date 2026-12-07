
const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");

const rl = readline.createInterface({
    input,
    output
});

// Login function using Promise
function Login(username, password) {
    return new Promise((resolve, reject) => {

        if (username === "admin" && password === "12345") {
            resolve({
                success: true,
                message: "Login successful!",
                user: username
            });
        }
        else {
            reject(new Error("Invalid credentials!"));
        }

    });
}

// Main function using Async/Await
async function loginmain() {
    try {
        const username = (await rl.question("Enter username: ")).trim();
        const password = (await rl.question("Enter password: ")).trim();

        const result = await Login(username, password);

        console.log("\n", result.message);
        console.log("Welcome,", result.user);

    }
    catch (err) {
        console.log("\nLogin failed:", err.message);
    }
    finally {
        rl.close();
    }
}

loginmain();

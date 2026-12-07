const readline = require("node:readline/promises");
const { stdin: input, stdout: output } = require("node:process");

const rl = readline.createInterface({
  input,
  output,
});

function Login(username, password) {
  return new Promise((resolve, reject) => {
    if (username === "admin" && password === "12345") {
      resolve({
        success: true,
        message: login successful,
        user: username,
      });
    } else {
      reject("Invalid credentials");
    }
  });
}
// hardcoded 
// Login("admin", 12345)
// .then(data => {console.log(data)})
// .catch(err =>{ console.log(err)})


async function loginmain() {
  try {
    const username = (await rl.question("Enter username: ")).trim();
    const password = (await rl.question("Enter password: ")).trim();

    await Login(username, password)
      .then((result) => {
        console.log("Success:", result.message);
      })
      .catch((err) => {
        console.error("Login failed:", err.message);
      });
  } 
  finally {
    rl.close();
  }
}

loginmain();
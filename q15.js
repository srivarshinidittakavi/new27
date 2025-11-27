const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Enter number of seconds to count down: ", (answer) => {
  let seconds = parseInt(answer);

  if (isNaN(seconds) || seconds <= 0) {
    console.log("Please enter a valid positive number.");
    rl.close();
    return;
  }

  console.log(`Starting countdown from ${seconds} seconds...`);

  let timer = setInterval(() => {
    console.log(`Remaining time: ${seconds} seconds`);
    seconds--;

    if (seconds < 0) {
      clearInterval(timer);
      console.log("Countdown Complete!");
      rl.close();
    }
  }, 1000);

  setTimeout(() => {
    console.log('Press "s" to stop the countdown early.');
    rl.input.on("data", (key) => {
      if (key.toString().trim().toLowerCase() === "s") {
        clearInterval(timer);
        console.log("Countdown stopped by user!");
        rl.close();
      }
    });
  }, 500);
});
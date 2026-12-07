import readline from "node:readline";


export const state = { alert: "" };

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

export const ask = (question) =>
  new Promise((resolve) => {
    rl.question(question, (answer) => resolve(answer.trim()));
  });

export const showAlert = () => {
  if (state.alert) {
    console.log(`\n${state.alert}`);
    state.alert = "";
  }
};

export function clearScreen() {
  if (process.stdout.isTTY) {
    process.stdout.write("\x1b[2J\x1b[3J\x1b[H");
  }
}

export const closeInput = () => rl.close();

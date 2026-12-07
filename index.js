import { ask, clearScreen, showAlert, state, closeInput } from "./ui.js";
import { momentTrack } from "./momentTrack.js";
import { localTrack } from "./localTrack.js";

const start = async () => {
  while (true) {
    clearScreen();
    console.log("Select Option of the Method to convert Date:");
    console.log("1. Moment");
    console.log("2. Local Function");
    console.log("0. Exit");
    showAlert();

    const choice = await ask("\nSelect Option (0-2): ");
    switch (choice) {
      case "1":
        await momentTrack();
        break;
      case "2":
        await localTrack()
        break;
      case "0":
        closeInput()
        return;
      default:
        state.alert = "INVALID OPTION. Choose 0-2";
    }
  }
};

start();

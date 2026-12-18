import moment from "moment";
import { ask, clearScreen, showAlert, state } from "./ui.js";

export const momentTrack = async () => {
  while (true) {
    clearScreen();
    console.log(
      "Input date with format (dd-mm-yyyy) ".concat(
        "to convert the format into (dd/mm/yyyy)",
      ),
    );
    console.log("Or type 'Back' to return to the main menu.");
    showAlert();

    const input = await ask("\nInput the date (dd-mm-yyyy): ");

    if (input.toLowerCase() === "back") {
      return;
    }

    const parsed = moment(input, "DD-MM-YYYY", true);
    if (parsed.isValid()) {
      console.log(`Format Conversion result: ${parsed.format("DD/MM/YYYY")}`);
      await ask("Press Enter to Continue....");
    } else {
      state.alert = "INVALID INPUT. Please read the instruction again!";
    }
  }
};

import { ask, clearScreen, showAlert, state } from "./ui.js";

export const formatDateToDDMMYYYY = (date) => {
  if (!(date instanceof Date) || Number.isNaN(date.getTime())) {
    return null;
  }

  // "2026-12-07T00:00:00.000Z"
  // -> "2026-12-07"
  // -> ["2026", "12", "07"]
  // -> "07/12/2026"

  return date.toISOString().slice(0, 10).split("-").reverse().join("/");
};
export const localParse = (dateInput) => {
  const parts = dateInput.split("-");
  if (parts.length !== 3) {
    return null;
  }

  const [dd, mm, yyyy] = parts;
  if (dd.length !== 2 || mm.length !== 2 || yyyy.length !== 4) {
    return null;
  }

  const isoString = `${yyyy}-${mm}-${dd}`;
  const date = new Date(isoString);

  if (Number.isNaN(date.getTime())) {
    return null;
  }
  if (date.toISOString().slice(0, 10) !== isoString) {
    return null;
  }

  return date;
};

export const localTrack = async () => {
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

    const isValid = localParse(input);
    if (isValid instanceof Date) {
      console.log(`Format Conversion result: ${formatDateToDDMMYYYY(isValid)}`);
      await ask("Press Enter to Continue....");
    } else {
      state.alert = "INVALID INPUT. Please read the instruction again!";
    }
  }
};

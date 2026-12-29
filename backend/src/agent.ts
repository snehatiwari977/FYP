
import { watchFile } from "fs";
import { execSync } from "child_process";

function runImport() {
  try {
    console.log("Checking Excel file...");

    execSync("npx tsx src/importer.ts", {
      stdio: "inherit"
    });

  } catch {
    console.log("Import failed. Will try again on the next change.");
  }
}

runImport();

watchFile(
  "disaster_data_100.xlsx",
  { interval: 5000 },
  (curr, prev) => {
    if (curr.mtimeMs !== prev.mtimeMs || curr.size !== prev.size) {
      console.log("Excel file changed! Importing again...");
      runImport();
    }
  }
);

console.log("Agent is watching the Excel file every 5 seconds...");

// Bring in two tools from Node: one to read files and one to write files.
    import { readFile, writeFile } from "node:fs/promises";

    // This class handles getting expenses from the file and saving them back.
    export class ExpenseStore {
      async load() {
        try {
          // Wait for Node to read the saved expenses as text.
          const text = await readFile("expenses.json", "utf8");

          // Change the JSON text into a list JavaScript can use.
          return JSON.parse(text);
        } catch (error) {
          // ENOENT means the file does not exist yet.
          // That is normal before the first save, so start with an empty list.
          if (error.code === "ENOENT") {
            return [];
          }

          // If something else went wrong, pass the error on.
          // We don't want to mistake a broken file for an empty list.
          throw error;
        }
      }

      async save(expenses) {
        // Change the whole list back into JSON text.
        // The 2 makes the file easier to read by indenting it with two spaces.
        const text = JSON.stringify(expenses, null, 2);

        // Wait for Node to save the whole list. If the file doesn't exist,
        // writeFile creates it. If it exists, writeFile replaces its contents.
        await writeFile("expenses.json", text, "utf8");
      }
    }
// Bring in the class that reads and saves expenses in the JSON file.
    import { ExpenseStore } from "./storage.js";

    // Create a store so we can call store.load() and store.save().
    const store = new ExpenseStore();

    // In "node index.js list", spots 0 and 1 hold the Node and script paths.
    // Spot 2 holds the command we typed: "list".
    const command = process.argv[2];

    async function listExpenses() {
      // Wait for the saved expenses before trying to show them.
      const expenses = await store.load();

      // If there are no items, show a message and stop this function.
      if (expenses.length === 0) {
        console.log("No expenses saved yet.");
        return;
      }

      // Go through the list one item at a time.
      // toFixed(2) displays 8 as 8.00.
      for (const expense of expenses) {
        console.log(expense.item + ": GH₵" + expense.price.toFixed(2));
      }
    }

    async function addExpense() {
      // In 'node index.js add "Beans" 12', spot 3 holds "Beans".
      // Spot 4 holds "12" as text, so use Number() to convert it.
      const item = process.argv[3];
      const price = Number(process.argv[4]);

      // Check for a missing name or a name made up of only spaces.
      // return stops the function before it can save anything.
      if (!item || item.trim() === "") {
        console.log("Enter an item name, like Beans.");
        return;
      }

      // Reject inputs like "twelve", 0, or -8.
      if (!Number.isFinite(price) || price <= 0) {
        console.log("Price must be a number greater than 0.");
        return;
      }

      // Load the old expenses first so we don't lose them when we save.
      const expenses = await store.load();

      // The three dots copy each old expense into the new list,
      // like moving groceries into a new bag before adding one more item.
      const updatedExpenses = [...expenses, { item: item.trim(), price }];

      // Save the whole list and only print success after the save finishes.
      await store.save(updatedExpenses);
      console.log("Expense saved.");
    }

    // Show examples if no command was typed or the command has a typo.
    function showHelp() {
      console.log('To add: node index.js add "Beans" 12');
      console.log("To list: node index.js list");
    }

    // Decide which function to run based on what the person typed.
    try {
      if (command === "add") {
        await addExpense();
      } else if (command === "list") {
        await listExpenses();
      } else {
        showHelp();
      }
    } catch (error) {
      // If reading or saving fails, show a short message instead of a stack trace.
      console.error("Could not finish: " + error.message);

      // Tell the terminal the command failed.
      process.exitCode = 1;
    }
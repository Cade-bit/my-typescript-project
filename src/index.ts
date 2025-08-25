// This is the entry point of the application.
// Importing utility functions from the helper module
import { formatDate, calculateSum } from './utils/helper';

// Main logic of the application
const main = () => {
    const date = new Date();
    console.log(`Current Date: ${formatDate(date)}`);

    const sum = calculateSum(5, 10);
    console.log(`Sum of 5 and 10: ${sum}`);
};

// Execute the main function
main();
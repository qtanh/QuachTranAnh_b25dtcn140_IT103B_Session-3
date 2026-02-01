let count = 0;
let lcount = 0;
let ooscount = 0;
let exoscount = 0;
let oscount = 0;
let decision;
let bookId;
let bookName;
let bookCurrency;
let bookCondition;
do {
    decision = prompt("Wanna check the next book? Yes/No").toLowerCase();
    if (decision == "no") {
        console.log("Checked book: ", count);
        console.log("Lost book: ", lcount);
        console.log("Out of stock book: ", ooscount);

        break;
    } else {
        do {
            bookId = prompt("Book id (can not be blanked): ");
        } while (bookId == null);
        bookName = prompt("Book name: ");
        do {
            bookCurrency = +prompt("Book currency (should be more or equal 0): ");
        } while (bookCurrency < 0);
        do {
            bookCondition = +prompt("Book condition(1 for usual, 2 for lost): ");
        } while (bookCondition != 1 && bookCondition != 2);
        if (bookCondition == 2) {
            lcount++;

        } else if (bookCondition == 1 && bookCurrency == 0) {
            ooscount++;
        } else if (bookCondition == 1 && bookCurrency >= 10) {
            exoscount++;

        } else {
            oscount++;
        }
        count++;
    }
} while (1);
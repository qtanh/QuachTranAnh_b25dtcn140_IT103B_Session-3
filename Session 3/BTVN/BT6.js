let readerName;
let readerId;
let typeOfReport;
let rateOfEmergency;
let highCount = 0;
let medCount = 0;
let lowCount = 0;
let posReport = 0;
let suggestions = 0;
let total = 0;
do {
    let selection = prompt("Is there any new report from readers? Yes/No").toLowerCase();
    if (selection == "no") {
        console.log("Total report done: ", total);
        console.log("Report rate 3: ", highCount, "times");
        console.log("Report rate 2: ", medCount, "times");
        console.log("Report rate 1: ", lowCount, "times");
        console.log("Suggestion: ", suggestions, "times");
        console.log("Positive report: ", posReport, "times");

        break;
    } else {
        total++;
        do {
            readerName = prompt("Reader name: ");
        } while (readerName == null);
        do {
            readerId = prompt("Reader id: ");
        } while (readerId == null);
        do {
            typeOfReport = +prompt("Type of report(1 for complains, 2 for suggestions, 3 for positive reports): ");
        } while (typeOfReport != 1 && typeOfReport != 2 && typeOfReport != 3);
        if (typeOfReport == 1) {
            do {
                rateOfEmergency = +prompt("Rate of emergency(1 for low, 2 for medium, 3 for high): ");
            } while (rateOfEmergency != 1 && rateOfEmergency != 2 && rateOfEmergency != 3);
        }
        if (typeOfReport == 1 && rateOfEmergency == 3) {
            console.log("Forward immediately to leader. High rate report");
            highCount++;
        } else if (typeOfReport == 1 && rateOfEmergency == 2) {
            console.log("Noted, will do it today. Medium rate report");
            medCount++;
        } else if (typeOfReport == 1 && rateOfEmergency == 1) {
            console.log("Do it right at counter");
            lowCount++;
        } else if (typeOfReport == 2) {
            console.log("Appriciate, your recommendation have been noted");
            suggestions++;

        } else if (typeOfReport == 3) {
            console.log("Thanks for your positive comment");
            posReport++;

        }
    }
} while (1);
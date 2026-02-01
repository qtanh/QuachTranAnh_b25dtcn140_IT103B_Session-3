let dayTaken;
let dayExpand;
let scount = 0;
let fcount = 0;
do {
    let selection = prompt("Do we have a new expand request? Yes/No").toLowerCase();
    if (selection == "no") {
        console.log(`Today you have expanded successfully for ${scount} customers`);
        console.log(`Today you did not expand for ${fcount} customers`);
        
        console.log("Thanks for using");
        break;
        
    } else {
        let times = prompt("How many customers today: ");
        for (let i = 0; i < times; i++) {
            
            let renterName = prompt("Borrower: ");
            let bookName = prompt("Book name: ");
            do {
                dayTaken = +prompt("Day taken (should be more or equal 1 day): ");
            } while (dayTaken < 1);
            do {
                dayExpand = +prompt("Day want to expand more (should be more or equal 1 day): ");
            } while (dayExpand < 1);
            let total = dayExpand + dayTaken;
            if (total > 60) {
                console.log("--Information--");
                console.log("Borrower: ", renterName);
                console.log("Book name: ", bookName);
                console.log("Day expand: ", dayExpand);
                console.log("Day taken: ", dayTaken);

                console.log("Can not be expanded: total rent days is over 60 days");
                fcount++;

            } else if (dayTaken > 45) {
                console.log("--Information--");
                console.log("Borrower: ", renterName);
                console.log("Book name: ", bookName);
                console.log("Day expand: ", dayExpand);
                console.log("Day taken: ", dayTaken);

                console.log("Can not be expanded: have been taken for so long");
                fcount++;

            } else{
                console.log("--Information--");
                console.log("Borrower: ", renterName);
                console.log("Book name: ", bookName);
                console.log("Day expand: ", dayExpand);
                console.log("Day taken: ", dayTaken);

                console.log("Expanded successfully");
                scount++;
            }
        }
    }
} while (0);
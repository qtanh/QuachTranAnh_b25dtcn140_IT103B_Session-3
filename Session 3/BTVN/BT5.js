let renterName;
let bookId;
let bookName;
let waitingDays;
let priority;
let failCount = 0;
let successCount = 0;
let otherWait = 0;
let total = 0;
do {

    let selection = prompt("Any request of pre-order? Yes/No").toLowerCase();
    if (selection == "no") {
        console.log("Total request done: ",total);
        console.log("Pre-order request susccess: ",successCount,"times");
        console.log("Rejected request: ",failCount,"times");
        console.log("Considering request: ",otherWait,"times");
        
        break;
    } else {
        total ++;
        renterName = prompt("Renter name: ");
        bookId = prompt("Book id: ");
        bookName = prompt("Book name: ");
        do {
            waitingDays = +prompt("Predict waiting days (should be more or equal 1): ");
        } while (waitingDays < 1);
    }
    do {
        priority = +prompt("Priority (1 for student, 2 equal lecturer or learner, 3 equal library staffs and special): ");
    } while (priority != 1 && priority != 2 && priority != 3);
    if (waitingDays > 45) {
        console.log("Renter name: ", renterName);
        console.log("Book id: ", bookId);
        console.log("Book name: ", bookName);
        console.log("Days to wait: ", waitingDays);
        console.log("Priority: ", priority);

        console.log("Rejected: waiting time is too long");
        failCount++;
    } else if (priority == 3) {
        console.log("Renter name: ", renterName);
        console.log("Book id: ", bookId);
        console.log("Book name: ", bookName);
        console.log("Days to wait: ", waitingDays);
        console.log("Priority: ", priority);

        console.log("Succsessfully ordered: Highest piority");
        successCount++;
    } else if (priority == 2 && waitingDays <= 30) {
        console.log("Renter name: ", renterName);
        console.log("Book id: ", bookId);
        console.log("Book name: ", bookName);
        console.log("Days to wait: ", waitingDays);
        console.log("Priority: ", priority);

        console.log("Successfully: First piority for lecturer and learner");
        successCount++;
    }else if(priority == 1 && waitingDays <=21){
        console.log("Renter name: ", renterName);
        console.log("Book id: ", bookId);
        console.log("Book name: ", bookName);
        console.log("Days to wait: ", waitingDays);
        console.log("Priority: ", priority);

        console.log("Successfully pre-ordered");
        successCount++;
    }else{
        console.log("Renter name: ", renterName);
        console.log("Book id: ", bookId);
        console.log("Book name: ", bookName);
        console.log("Days to wait: ", waitingDays);
        console.log("Priority: ", priority);

        console.log("Temporary pre-ordered, wait for more consideration");
        otherWait++;
    }
} while (1);

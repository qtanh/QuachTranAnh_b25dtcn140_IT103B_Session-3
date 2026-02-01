let times = +prompt("How many returns today: ");
let count = 0;
let dayTaken;
for(let i =0; i<times; i++){
    console.log("--Information--");
    let customerName = prompt("Customer name: ");
    let bookName = prompt("Book name: ");
    do {
        dayTaken = +prompt("Day taken (Should be more than or equal 1 day): ");
    } while (dayTaken<1);
    if(dayTaken <=14){
        console.log("Customer name: ",customerName);
        console.log("Book name: ",bookName);
        console.log("Day taken: ",dayTaken);

        console.log("Returned on time!");
    } else if(dayTaken>14 && dayTaken<=21){
        console.log("Customer name: ",customerName);
        console.log("Book name: ",bookName);
        console.log("Day taken: ",dayTaken);
        count++;

        console.log("A bit late, need to remind customer");
    }else{
        console.log("Customer name: ",customerName);
        console.log("Book name: ",bookName);
        console.log("Day taken: ",dayTaken);
        count++;

        console.log("Too late, need a penalty notice");
    }
}
console.log("Total returns: ",times);
console.log(`There are ${count} late returns`);


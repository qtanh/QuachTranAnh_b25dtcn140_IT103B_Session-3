let times = +prompt("How many people borrowed book today: ");
for(let i=0; i<times; i++){
    console.log("--Information--");
    let renterName = prompt("Renter name: ");
    let bookName = prompt("Book name: ");
    let dayTaken = +prompt("Day taken: ");
    if (dayTaken>14) {
        console.log("Renter name: ",renterName);
        console.log("Book name: ",bookName);
        console.log("Day taken: ",dayTaken);
        
        console.log("Waring: The renting period is over the rule");
        
    } else {
        console.log("Renter name: ",renterName);
        console.log("Book name: ",bookName);
        console.log("Day taken: ",dayTaken);

        console.log("Successfully borrowed!");
        
    }
}
console.log(`!There are ${times} renters today`);

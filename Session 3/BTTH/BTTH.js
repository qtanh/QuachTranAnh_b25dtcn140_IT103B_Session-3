let logIn;
let amount;
let cost;
let totalCost = 0;
let pick;
let count = 3;
logIn = prompt("Enter password: ") .toLowerCase();
let flag = true;
while (logIn != "admin123") {
    if (count==1) {
        console.log("System locked");
        flag = false;
        break;
    }
    logIn = prompt(`Please re-enter password,you only have ${count-=1} times try left `);
    count--;
}
if (flag) {
    while (pick!=3) {
        pick = +prompt("Menu \n"
            + "1. Import new books\n"
            + "2. Draw map of book shelfs\n"
            + "3. Out\n" +"Your choice: "
        );
        switch (pick) {
            case 1:
                amount = prompt("How many book that you want to import?");
                for(let i =0; i<amount; i++){
                    cost = +prompt("Book price: ");
                    if (cost<0) {
                        console.log("Price should not be negative!");
                        continue;
                    }
                    totalCost+=cost;
                }
                console.log("Total cost this time: ",totalCost,"$");
                
                break;
            case 2:
                for(let i=1;i<=3;i++){
                    for(let j =1;j<=5;j++){
                        console.log(`Area ${i} - shelf ${j}`);
                        if(i==2&&j==3){
                            console.log("%c Currently fixing","font-style: italic");
                        }
                    }
                }
                break;
            case 3:
                    console.log("See ya");
                    
                break;
            default:
                console.log("Your choice is not available");
                
                break;
        }
    }
} else {
    console.log("You are not log in yet.");
    
}
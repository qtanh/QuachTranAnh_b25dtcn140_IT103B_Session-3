let password;
let count =0;
while (password!=="123456") {
    password = prompt("Enter password: ");
    count++;
    if(count>=3){
        break;
    }
}
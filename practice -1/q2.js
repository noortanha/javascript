const prompt = require('prompt-sync')();
let num= Number(prompt());
if(num%2==0){
    console.log("The Number is even.");
}
else{
    console.log("The number is odd");
}
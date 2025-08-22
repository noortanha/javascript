var numbers = [1, 2, 3, 3, 4, 4, 5, 6, 7, 8, 9, 10];
var greatest_num=numbers[0];
for (let i=0;i<numbers.length;i++){
    if(numbers[i]>greatest_num){
        greatest_num=numbers[i];
    }
}
console.log(greatest_num);
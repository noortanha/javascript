const big_name=(array)=>{
    let bg= array[0];
    for(let i=0;i<array.length;i++){
        if(bg.length<array[i].length){
            bg=array[i]
        }
    }
    return bg;
}
var friends = ["rahim", "karim", "abdul", "sadsd", "heroAlom"];
const result= big_name(friends);
console.log(result);
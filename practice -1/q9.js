const monthly_savings=(array,living_cost)=>{
    total_payment=0;
    for(let i=0;i<array.length;i++){
        if(array[i]>=3000){
            total_payment += (array[i]-array[i]*0.2);
        }
        else{
            total_payment +=array[i];
        }
    }
    if(total_payment-living_cost >=0){
        return total_payment-living_cost;
    }
    else{
        return "earn more";
    }

}
let a=(prompt());
let array= a.split(",").map(Number);
let living_cost= Number(prompt());
const ans= monthly_savings(array,living_cost);
console.log(ans);
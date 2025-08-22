const ar = [1,5,3,20,4,2,9,7,6,8,12,15,11,18,16,13,19,14,10,17];

for (let i = 0; i < ar.length; i++) {
    for (let j = i + 1; j < ar.length; j++) {
        if (ar[i] > ar[j]) {
            let temp = ar[i];
            ar[i] = ar[j];
            ar[j] = temp;
        }
    }
}

console.log(ar);

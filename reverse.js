const number = [1,2,3,4,5];
const reversed = [];
for(let i = 0; i < number.length; i++){
    // console.log(number[i]);
    reversed.unshift(number[i])
    
}
// console.log(reversed);
for(let i = number.length-1; i<0; i--){
    reversed.push(number[i])
  
    
}
console.log(reversed);
for(let num of number){
    reversed.unshift(num)
}
console.log(reversed);


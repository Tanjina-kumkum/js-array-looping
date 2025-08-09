const numbers= [5,8, 7, 9,10, 2, 4, 3,1,6];
console.log(numbers);
numbers.sort()
console.log(numbers);
const student = ['sakib', 'rakib', 'munmun', 'symon', 'kumkum'];
student.sort()
console.log(student);

const sorted_numbers = numbers.sort(function(a, b){return a - b})
console.log(sorted_numbers);


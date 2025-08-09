const employees = [
    {
        name: 'Atik', age: 40, designation: 'player', salary: 30000
    }, {
        name: 'munmun', age: 41, designation: 'doctor', salary: 40000
    }, {
        name: 'reba', age: 50, designation: 'teacher', salary: 50000
    }

];
// console.log(employees[1].salary);
// for (const employee of employees){
//     console.log(employee.salary,  employee.designation);
    
// }
for (const emp of employees){
    const person = emp;
    const personInfo = person.name + '| ' + ' type' + ' ' +  person.salary
    console.log(personInfo);
    
}
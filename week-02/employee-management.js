const employees = [
    { id: 1, name: "Arun", salary: 25000, department: "IT" },
    { id: 2, name: "Kumar", salary: 35000, department: "HR" },
    { id: 3, name: "Ravi", salary: 45000, department: "IT" },
    { id: 4, name: "Priya", salary: 30000, department: "Finance" }
];



function displayEmployees() {
    employees.forEach((employee) => console.log(employee.name + "-" + employee.salary));
}

displayEmployees();

function getITEmployees() {
    return (employees.filter((employee) => employee.department === "IT"));

}

const emp = getITEmployees();
console.log(emp);


function calculateTotalSalary() {
    return (employees.reduce((sum, employee) => sum + employee.salary, 0));

}

console.log(calculateTotalSalary());


function increaseSalaries() {
    return employees.map(employee => ({
        ...employee,salary:employee.salary + (employee.salary * 10) / 100}));
    
}

console.log(increaseSalaries());


function findEmployee(id){

    const upt=employees.find(employee=>employee.id===id);
    if(upt)
    {
        return(upt);
    }
    return("Employee not found");
    
}


console.log(findEmployee(3));
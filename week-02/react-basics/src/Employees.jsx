

function Employees(){
    const employees = [
    { id: 1, name: "Arun", salary: 25000 },
    { id: 2, name: "Kumar", salary: 35000 },
    { id: 3, name: "Ravi", salary: 45000 }
];

return (
    <ul>
        {employees.filter(employee=>employee.salary>30000).map(employee=>(
            <li key={employee.id}>
                {employee.name}-{employee.salary}
            </li>
        ))}
    </ul>
);
}

export default Employees;
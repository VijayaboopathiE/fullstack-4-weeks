import { useState } from "react";

function Employee(){
const [employee, setEmployee] = useState({
    name: "Arun",
    salary: 25000
});
function increase(){
    setEmployee(prev=>({...prev, salary:prev.salary+5000}));
}
return(
<>
<h2>{employee.name}</h2>
<h2>Salary:{employee.salary}</h2>
<button onClick={increase}>Increase Salary</button>
</>

);

}
export default Employee;
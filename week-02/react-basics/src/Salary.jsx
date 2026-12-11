import { useEffect } from "react";
import { useState } from "react";

function Salary(){
    const[salary, setSalary]=useState(25000);

    useEffect(()=>{
        console.log("Salary: ",salary);
    },[salary]);

    return(
        <>
        <h2>{salary}</h2>
        <button onClick={()=>setSalary(salary+5000)}>Add</button>
        </>
    );
}

export default Salary;
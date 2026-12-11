import { useEffect,useState } from "react";

function Visitor(){
    const [visit,setVisit]=useState(0);

    useEffect(()=>{
        document.title=`Visitors (${visit})`;
    },[visit]);
    return(
    <>
    <h2>Visitors: {visit}</h2>
    <button onClick={()=>setVisit(visit+1)}>Add Visitor</button>
    </>
    );
}
export default Visitor;
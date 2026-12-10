import { useState } from "react";

function Department() {
    const [text, setText] = useState("Select Department");

    return (
        <>
            <h2>{text}</h2>
            <button onClick={()=> setText("IT")}>
                IT
            </button>
            <button onClick={()=> setText("HR")}>
                HR
            </button>
            <button onClick={()=> setText("Select Department")}>
                Reset
            </button>
        </>
    );
}

export default Department;
import { useState } from "react";

function LiveName() {
    const [name, setName] = useState("");

    return (
        <>
        <h3>Enter your name:</h3>
            <input  
                value={name}
                onChange={e => setName(e.target.value)}
            />
            <p>Hello {name}</p>
        </>
    );
}

export default LiveName;
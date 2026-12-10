import { useState } from "react";

function Password() {
    const [isVisible, setIsVisible] = useState(false);

    return (
        <>
        <input type={isVisible ? "text" : "password"} 
        value="React123"
         readOnly/>

        <button onClick={()=>setIsVisible(prev=>!prev)}>{isVisible?"Hide":"Show"}</button>
        </>
    );
}
export default Password;
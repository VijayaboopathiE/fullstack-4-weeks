import { useState } from "react";

function Registration() {

    const [name, setName] = useState("");
    const [mail, setMail] = useState("");
    const [password, setPassword] = useState("");

    function handleSubmit(e) {
        e.preventDefault();
        if(name.trim()==="" || mail.trim()==="" || password.trim()===""){
            alert("Please fill all fields");
            return;
        }

        if(password.length<8){
            alert("Password must contain at least 8 characters");
            return;
        }


        console.log(name);
        console.log(mail);
        setMail("");
        setName("");
        setPassword("");
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
                value={name}
                onChange={e => setName(e.target.value)}
            />
            <input
                type="email"
                value={mail}
                onChange={e => setMail(e.target.value)}
            />
            <input
                type="password"
                value={password}
                onChange={e => setPassword(e.target.value)}
            />
            <button type="submit">Register</button>
        </form>
    );
}

export default Registration;
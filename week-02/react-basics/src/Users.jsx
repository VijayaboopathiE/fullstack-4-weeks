import { useEffect, useState } from "react";


function Users() {
    const [users, setUsers] = useState([]);
    const [load,setLoad]=useState(true);
    const [flag,setFlag]=useState(false);
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(response => {
    if (!response.ok) {
        throw new Error("Request failed");
    }
    return response.json();
})
            .then(data =>{setUsers(data)
                setLoad(false);
                })

        .catch(error=>{console.log("Failed to fetch users");  
        setLoad(false)
        setFlag(true);
    });
    }, []);

    return (
        <>
            <h2 >Users</h2>
            {flag && <p>Failed to fetch users</p>}
            {load && <p>Loading....</p>}
            {users.map(user => (
                <p key={user.id}>{user.name}</p>
            ))}
        </>
    );

}

export default Users;
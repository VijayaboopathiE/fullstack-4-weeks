
const userContainer = document.getElementById("user");
async function getUsers() {


    try {
        userContainer.textContent = "Loading users...";
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) {
            throw new Error("Unable to load users");
        }
        const data = await response.json();

        const cards = data.map((user)=> `
            <div>
            <h2>Name: ${user.name}</h2>
            <p>Mail: ${user.email}</p>
            <p>City: ${user.address.city}</p>
             </div>
            `).join("");
           

            console.log(cards);
            userContainer.innerHTML = cards;



    }
    catch (e) {
        userContainer.textContent="Unable to load users";
    }
}

getUsers();


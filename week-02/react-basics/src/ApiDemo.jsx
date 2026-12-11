function ApiDemo() {

    function getData() {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(response => response.json())
            .then(data => console.log(data));
    }

    return (
        <button onClick={getData}>Get Users</button>
    );
}

export default ApiDemo;
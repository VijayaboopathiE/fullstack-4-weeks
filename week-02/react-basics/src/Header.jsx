import "./index.css";
function Header() {
    const name = "VIJAYABOOPATHI";
    const degree = "MCA";
    const role = "Full Stack Developer";
    return (<>

        <h1>My Portfolio</h1>
        <h2 className="name">{name}</h2>
        <h3 className="degree">Qualification: {degree}</h3>
        <p className="role">Career Goal: {role}</p>
        <p>I am learning React</p>


    </>);
}

export default Header;
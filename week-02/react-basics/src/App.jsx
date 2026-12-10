import Header from "./Header.jsx";
import Contact from "./Contact.jsx";
import Status from "./Status.jsx";
import Skills from "./Skills.jsx";
import Employess from "./Employees.jsx";
import Download from "./Download.jsx";
import Counter from "./Counter.jsx";
import Department from "./Department.jsx";
import Password from "./Password.jsx";
import LiveName from "./LiveName.jsx";
import SkillList from "./SkillList.jsx";
import Employee from "./Employee.jsx";
import ShoppingCart from "./ShoppingCart.jsx";
function App() {
    return <>
        <Header />
        <Contact title="Contact Me" color="blue" />
        <Contact title="Hire Me" color="green" />
        <Contact />
        <Status isOnline={true} />
        <Skills />
        <Employess />
        <Download />
        <Counter />
        <Department />
        <Password />
        <LiveName />
        <SkillList />
        <Employee />
        <ShoppingCart/>

    </>
}

export default App;
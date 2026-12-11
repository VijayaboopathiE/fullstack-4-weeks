import { useState } from "react";

function StudentRegistration() {
    const [name, setName] = useState("");
    const [mail, setMail] = useState("");
    const [course, setCourse] = useState("");
    const [students, setStudents] = useState([]);


    function handleSubmit(e) {
        e.preventDefault();
        if (name.trim() === "" || mail.trim() === "" || course.trim() === "") {
            alert("Please fill all fields");
            return;
        }

        setStudents(prev => [
            ...prev,
            { name, mail, course }
        ]);


        console.log(name);
        console.log(mail);
        console.log(course);
        setMail("");
        setName("");
        setCourse("");
    }
    return (



        <>
            <h1>Student Registration System</h1>
            <br></br>
            <form onSubmit={handleSubmit}>
                <input
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Enter student name"
                />
                <input
                    type="email"
                    value={mail}
                    onChange={e => setMail(e.target.value)}
                />
                <select
                    value={course}
                    onChange={e => setCourse(e.target.value)}
                >
                    <option value="">Select Course</option>
                    <option value="Java">Java</option>
                    <option value="React">React</option>
                    <option value="Python">Python</option>
                </select>


                <button type="submit">Register</button>



            </form>

            <h2>Total Students: {students.length}</h2>



            {students.map((student, index) => (
                <p key={index}>
                   Name: {student.name} - Email: {student.mail} - Course: {student.course}
                </p>
            ))}

        </>
    );

}
export default StudentRegistration;
function Skills() {
    const skills = ["HTML", "CSS", "JavaScript", "React", "Java"];

    return (

        <ul>
            {skills.map((skill) => <li key={skill}>{skill}</li>)}

        </ul>
    );
}

export default Skills;
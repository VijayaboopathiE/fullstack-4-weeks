import { useState } from "react";
function SkillList() {
    const [skill, setSkill] = useState(["HTML", "CSS"]);

    function addSkill() {
        setSkill(prev => [...prev, "JavaScript" ]);
    }

    return (
        <>
            <h2>Skill List</h2>
            <p>{skill.join(", ")}</p>
            <button onClick={addSkill}>Add</button>

        </>
    );
}
export default SkillList;
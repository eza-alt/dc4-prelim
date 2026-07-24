function SkillList() {
const skills = ["Cooking", "Dancing", "Decorating"]


return(
<div>
   
    <h2>My Skills</h2>
    <p>I know {skills.length} skills</p>
   <li><ol>{skills[0]}</ol></li>
   <li><ol>{skills[1]}</ol></li>
   <li><ol>{skills[2]}</ol></li>


</div>
)

}

export default SkillList 
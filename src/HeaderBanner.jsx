function HeaderBanner() {
const name = "Edmelonie Nava";
const course = "BSIT";
const yearLevel = "3rd Year"
const tagline = "God is good, all the time"

return(
<div>
    <h1>{name}</h1>
    <h3>{yearLevel} {course}</h3>
    <p>{tagline}</p>
</div>
)

}

export default HeaderBanner 
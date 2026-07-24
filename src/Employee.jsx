function Employee(props) {
    return (
        <div>
            <h2>{props.employeeName}</h2>
            <p>{props.position}</p>
            <p>{props.department}</p>
            <p>{props.salary}</p>
        </div>
    )
}
export default Employee
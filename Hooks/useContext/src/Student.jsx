import { useContext } from "react";
import StudentContext from "./StudentContext";

function Student() {

    const name = useContext(StudentContext);
    return (
        <div>
            <h2>Student Profile</h2>
            <p>Student Name: {name}</p>
        </div>
    );
}

export default Student;

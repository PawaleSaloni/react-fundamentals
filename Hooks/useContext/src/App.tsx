import StudentContext from "./StudentContext";
import Student from "./Student";

function App() {
    const studentName = "Saloni";

    return (
        <StudentContext.Provider value={studentName}>
            <h1>Student Dashboard</h1>
            <Student />
        </StudentContext.Provider>
    );
}

export default App;
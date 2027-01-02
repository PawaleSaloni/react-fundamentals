import { useState } from "react";

function StudentSearch() {
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");

    function searchStudent() {
        if (name.trim() === "") {
            setMessage("Please enter a student name");
            return;
        }
        setMessage(`Searching for ${name}...`);
    }

    function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
        if (event.key === "Enter") {
            searchStudent();
        }
    }

    function clearSearch() {
        setName(""); setMessage("");
    }
    return (
        <div>
            <h2>Student Search</h2>
            <input value={name} onChange={e => setName(e.target.value)} onKeyDown={handleKeyDown} placeholder="Enter student name"/>
            <button onClick={searchStudent}> Search </button>
            <button onClick={clearSearch}> Clear </button>
            <p>{message}</p>
        </div>
    );
}

function App() {
    return (
        <div>
            <h1>Student Portal</h1>
            <StudentSearch />
        </div>
    );
}

export default App;
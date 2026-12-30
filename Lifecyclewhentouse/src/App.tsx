import { useState } from "react";

import Student from "./Components/Student";
import StudentDashboard from "./Components/StudentDashboard";
import Timer from "./Components/Timer";

function App() {
    const [visible, setVisible] = useState(true);
    const [showTimer, setShowTimer] = useState(true);

    return (
        <div>
            <h1>React Component Lifecycle Demo</h1>

            <hr />

            {/* Student Component */}
            <Student name="Saloni" />

            <hr />

            {/* Student Dashboard */}
            <button onClick={() => setVisible(prev => !prev)}>
                {visible ? "Hide" : "Show"} Dashboard
            </button>

            {visible && <StudentDashboard />}

            <hr />

            {/* Timer Component */}
            <button onClick={() => setShowTimer(prev => !prev)}>
                {showTimer ? "Hide" : "Show"} Timer
            </button>

            {showTimer && <Timer />}
        </div>
    );
}

export default App;
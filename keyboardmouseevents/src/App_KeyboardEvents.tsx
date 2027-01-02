import { useState } from "react";

function KeyboardEventsExample() {
    const [key, setKey] = useState("");

    function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
        setKey(event.key);
        console.log("Pressed key:", event.key);
    }
    return (
        <div>
            <h2>Keyboard Events</h2>
            <input type="text" placeholder="Press any key" onKeyDown={handleKeyDown}/>
            <p>Last pressed key: {key}</p>
        </div>
    );
}

function App() {
    return (
        <div>
            <h1>Keyboard Events Example</h1>
            <KeyboardEventsExample />
        </div>
    );
}

export default App; 
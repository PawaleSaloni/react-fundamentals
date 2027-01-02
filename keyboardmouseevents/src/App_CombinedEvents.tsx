import { useState } from "react";

function CombinedEventsExample() {
    const [text, setText] = useState("");
    const [message, setMessage] = useState("");

    function handleClick() {
        setMessage("Button clicked!");
    }

    function handleKeyDown(
        event: React.KeyboardEvent<HTMLInputElement>
    ) {
        if (event.key === "Enter") {
            setMessage("Enter key pressed!");
        }
    }
    return (
        <div>
            <button onClick={handleClick}> Click Me </button>
            <input value={text} onChange={e => setText(e.target.value)} onKeyDown={handleKeyDown} placeholder="Type something"/>
            <p>{message}</p>
            <p>You typed: {text}</p>
        </div>
    );
}

function App() {
    return (
        <div>
            <h1>Combined Events Example</h1>
            <CombinedEventsExample />
        </div>
    );
}

export default App;

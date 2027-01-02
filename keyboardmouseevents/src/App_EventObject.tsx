function EventObjectExample() {

    function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
        console.log("Event type:", event.type);
        console.log("Target:", event.target);
        console.log("Current target:", event.currentTarget);
    }
    return (
        <button onClick={handleClick}> Click Me </button>
    );
}

function App() {
    return (
        <div>
            <h1>Event Object Example</h1>
            <EventObjectExample />
        </div>
    );
}

export default App;

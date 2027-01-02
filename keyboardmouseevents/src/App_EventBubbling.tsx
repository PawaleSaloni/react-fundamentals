function EventBubblingExample() {

    function handleParentClick() {
        console.log("Parent clicked");
    }

    function handleChildClick() {
        console.log("Child clicked");
    }
    return (
        <div onClick={handleParentClick}>
            <button onClick={handleChildClick}>Click Me</button>
        </div>
    );
}

function App() {
    return (
        <div>
            <h1>Event Bubbling Example</h1>
            <EventBubblingExample />
        </div>
    );
}

export default App;

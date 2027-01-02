function ChildExample() {

    function handleChildClick(event: React.MouseEvent<HTMLButtonElement>) {
        event.stopPropagation();
        console.log("Child clicked");
    }
    return (
        <div onClick={() => console.log("Parent clicked")}>
            <button onClick={handleChildClick}>Click Me</button>
        </div>
    );
}

function App() {
    return (
        <div>
            <h1>Stop Propagation Example</h1>
            <ChildExample />
        </div>
    );
}

export default App;
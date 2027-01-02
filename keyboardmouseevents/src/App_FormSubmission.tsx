function FormExample() {

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();
        alert("Form submitted using React!");
    }
    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Enter name" />
            <button type="submit">Submit</button>
        </form>
    );
}

function App() {
    return (
        <div>
            <h1>Form Example</h1>
            <FormExample />
        </div>
    );
}

export default App;

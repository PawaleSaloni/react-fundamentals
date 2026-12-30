
import React ,{useState} from 'react';

function Child(props) {

    const [count, setCount] = useState(props.message);
    const handleClick = () =>{
        const newCount = count + 1;
        setCount(newCount);
        props.sendMessage(newCount);
    };
    return(
        <div>
            <h2>Child Component</h2>
            <p>Count: {count}</p>
            <button onClick={handleClick}>Send Message to Parent</button>
        </div>
    );
}
export default Child;


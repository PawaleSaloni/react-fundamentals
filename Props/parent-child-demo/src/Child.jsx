import Parent from "./Parent";

function Child(props){
    return(
        <div>
            <h2>Child Component</h2>
            <h3>{props.name}</h3>
            <h3>{props.messsage}</h3>
            <h3>Hello From {props.name}</h3>
        </div>
    )
}
export default Child;
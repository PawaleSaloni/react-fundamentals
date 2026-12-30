import React, { useState } from "react";
import Child from "./child";

function Parent(){
    const [likes, setLikes] =useState(15);
    const receiveMessage = (data) =>{
        setLikes(data);
    };

    return (
        <div>
            <h1>Parent Component...</h1>
            <br/>
            <label>Likes: {likes}</label>
            <hr/>
            <Child message={likes} sendMessage={receiveMessage}/>
        </div>
    );    
}
export default Parent;
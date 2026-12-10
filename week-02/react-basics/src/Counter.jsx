import { useState } from "react";

function Counter() {
    const[count,setCount]=useState(0);

    function increase() {
        setCount(count=>count+2);
        setCount(count=>count+3);
    }
    function decrease(){
        if(count>0){
        setCount(count-1);
        }
    }
    function reset(){
        setCount(0);
    }

    return (
        <>
            <h2>{count}</h2>
            <button onClick={increase}>Increase</button>
            <button onClick={decrease}>Decrease</button>
            <button onClick={reset}>Reset</button>
        </>
    );
}

export default Counter;
import { useEffect } from "react";

function Welcome(){

    useEffect(()=>{
        console.log("Welcome component loaded");
    },[]);


    return(
        <h1>Welcome to React</h1>
    );
}
export default Welcome;
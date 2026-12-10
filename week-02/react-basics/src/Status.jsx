


function Status( {isOnline}){
    return(
        <>
    <p>{isOnline ? "Online":"Offline"}</p>
    {isOnline&&<p>Available for chat</p>}
    </>
);

}

export default Status;
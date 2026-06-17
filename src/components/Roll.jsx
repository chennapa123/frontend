import "../index.css";

function Roll({user}){
    return (
        <>
        <div className = "card">
        <h1>Students Name: {user.name}</h1>
        <h2>Student Age: {user.age}</h2>
        </div>
        </>
    );
}

export default Roll;

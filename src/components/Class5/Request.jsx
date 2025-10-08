import { useState, useEffect } from "react";

function Request(){
    const [users, setUsers] = useState([]) //Store users here

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users") //1. Make the request
        .then((response) => {
            if (!response.ok){
                throw new Error("Network response was not okay")
            }
            return response.json() //2. Convert response to json
        })
        .then((data) => {
            setUsers(data) //save users in state

        })
        .catch((err) => {
            console.log('an error occured')
        })
    }, [])

    return(
        <div>
            <h2>Users List</h2>
            <ul></ul>

        </div>
    )
} 

export default Request
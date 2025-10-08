import { useEffect, useState } from "react";

function UseEffectComponent () {
    const [count, setCount] = useState(0)
    const [name, setName] = useState('')

    // useEffect(() => {

    //     console.log("Component re-rendered")
    // })// This will run after every re-render

    // useEffect(() => {
    //     console.log("Run only on mount")
    // }, [])

    useEffect(() => {
        console.log("value of name changed")
    }, [name])

    return(
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>Increase</button> <br />
            <button onClick={() => setCount(count - 1)}>Decrease</button> <br />


            <input type="text" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
    )
}

export default UseEffectComponent
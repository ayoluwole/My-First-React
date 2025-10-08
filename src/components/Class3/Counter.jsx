import { useState } from "react"

function Counter(){
    const [count, setCount] = useState(0)

    const updateCountIncrement = () =>{
        setCount(count + 1)
    }

    const updateCountDecrement = () =>{
        setCount(count - 1)
    }

    const updateCountReset = () =>{
        setCount(0)
    }


    return(

        <div>
            <p>{count}</p>
            <button onClick={updateCountIncrement}>Increment</button>


            <button onClick={updateCountDecrement}>Decrement</button>


            <button onClick={updateCountReset}>Reset</button>
        </div>
    )
}

export default Counter
import { useState } from "react"




function MyComponent(){

    const [car, setCar] = useState({year:2024, make: "ford", model: "mustang"})

    const handleYearChange = (e) =>{
        setCar({...car, year:e.target.value})
    }

    const handleMakeChange = (e) =>{
        setCar({...car, make:e.target.value})
    }

    const handleModelChange = (e) =>{
        setCar({...car, model:e.target.value})
    }

    return(
        <div>
            <p>Your Favourite Car is: {car.year} {car.make} {car.model}</p>

            <input type="number" value={car.year} onChange={handleYearChange}/>
            <input type="text" value={car.make} onChange={handleMakeChange} />
            <input type="text" value={car.model} onChange={handleModelChange} />
        </div>
    )
}

export default MyComponent
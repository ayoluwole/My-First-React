import { useState} from "react"


function ListTwo(){
    const [foods, setFood] = useState(['Orange', 'Banana', 'Pears'])
    const [newFood, setNewFood] = useState ("Apple")

    function handleInputChange (e){
        setNewFood(e.target.value)
    }

    function handleAddFood(){
        setFood([...foods, newFood])
    }

    function handleDelete (index){
        setFood(foods.filter((_, i) => i !== index))
    }

    return(
        <div>
            <h2>List of Food</h2>

            <ul>
                {foods.map((food, index) => (
                    <li key={index}>

                        {food}

                        <button onClick={() => handleDelete(index)}>Delete</button>
                    </li>

                ))}
            </ul>

            <input type="text" value={newFood} placeholder="Enter Food" />
            <button onClick={handleAddFood}>Add Food</button>
        </div>
    )
}


export default ListTwo
function Food(){

    const food1 = "Rice and Beans"
    const food2 = "Pounded Yam"

    return(
        <div>
            <ul>
                <li>
                    {food1}
                </li>
                <li>
                    {food2}
                </li>
                <li>
                    {food2.toUpperCase()}
                </li>
            </ul>
        </div>
    )
}

export default Food
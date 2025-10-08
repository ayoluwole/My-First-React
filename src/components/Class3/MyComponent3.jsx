import { useState } from "react"
import { Link } from "react-router"
import { useNavigate } from "react-router"

function MyComponent3(){
        const navigate = useNavigate()
    const [fullname, setFullName] = useState("Oluwole Ayomide")
    const [text, setText] = useState("Your Message Here")
    const [pet, setPet] = useState("Dog")

    const handleFullnameChange = (e) => {
        setFullName(e.target.value)
    }

    const handleTextChange = (e) => {
        setText(e.target.value)
    }

    const handlePetChange = (e) => {
        setPet(e.target.value)
    }

        return(
            <div>
                <p>{fullname}</p>
                <input value={fullname} type="text" onChange={handleFullnameChange}/>

                <p>{text}</p>
                <textarea value={text} name="" id="" onChange={handleTextChange}></textarea>

                <br /><br />
                <select value={pet} name="" id="" onChange={handlePetChange}>
                    <option value="">Choose Your Pet</option>
                    <option value="Bark">Dog</option>
                    <option value="Meow">Cat</option>
                    <option value="Chatter">Monkey</option>
                </select>
                <p>{pet}</p>

                <button><Link to="/about">About</Link></button>
                <button><Link to="/Contact">Contact</Link></button> <br /> <br />

                <button onClick={() => navigate('/about')}>About</button>
                <button onClick={() => navigate('/contact')}>Contact</button>
            </div>
        )
}

export default MyComponent3 
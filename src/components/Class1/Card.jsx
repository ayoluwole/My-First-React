import Nit from '../../assets/nithub.png'

function Card(){

    return(
        <div className='card'>
            <img src={Nit} alt="" className='card-img'/>
            <h2 className="card-title">Ayomide</h2>
            <p className="card-text">Hello, I'm a Web Developer</p>
        </div>
    )
}

export default Card
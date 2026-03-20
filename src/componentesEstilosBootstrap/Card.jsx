import hero from '../assets/hero.png'

export default function Card() {
    return(
       <div className="container d-flex justify-content-center"> 
        <div className="card mt-3 mb-3 text-center" style={{width: "18rem"}}> 
            <img src={hero} className="card-img-top" alt="berserk"/>
            <div className="card-body">
                <h5 className="card-title">CASCADAS</h5>
                <p className="card-text">CASCADAS 1,2,3.</p>
                <button className="btn btn-dark border border-2 border-light">Go watch</button>
            </div>
        </div>
       </div> 
    )
}


import globe from '../assets/globe.png'

export default function Header(){
    return (
        <div className="header">
            <img src= {globe}/>
            <h1>My travel journal</h1>
        </div>
    )
}
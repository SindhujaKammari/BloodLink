import { Link } from "react-router-dom";
import "./Navbar.css"
export default function Navbar(){
    return(
        <nav>
            <Link to="/">Home</Link>
            <span className="nav-separator" aria-hidden="true" />
            <Link to="/donor/register">Register Donor</Link>
            <span className="nav-separator" aria-hidden="true" />
            <Link to="/modify">Modify Donor</Link> 
            <span className="nav-separator" aria-hidden="true" />
            <Link to="/search/donors">Search a Donor</Link>
            <span className="nav-separator" aria-hidden="true" />
            <Link to="/receiver/register">Register Reciever</Link>
        </nav>
    )
}
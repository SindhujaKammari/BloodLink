import { useNavigate } from "react-router-dom"

export default function CommonError(){
    const navigate = useNavigate();
    return(
        <div>
            <h1 style={{color:"#151515"}}>Page Not Found</h1>
            <h2 style={{color:"#151515"}}>404 Error</h2>
            <button type="button" onClick={() => navigate("/")}>Go to Home</button>
        </div>
    )
}
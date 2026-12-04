import "./ModifyError.css"
import { useLocation, useNavigate } from "react-router-dom";


export default function Error(){
    const { state } = useLocation();
    const navigate = useNavigate();

    return(
        <div id="container">
            <div id="errorMsg" role="alert">
                <div>
                    <svg className="error-drop" width="96" height="110" viewBox="0 0 96 110" aria-hidden="true">
                        <path d="M48 4C48 4 10 46 10 70a38 38 0 0 0 76 0C86 46 48 4 48 4z" fill="#B5121B"/>
                        <rect x="44" y="50" width="8" height="26" rx="4" fill="#fff"/>
                        <circle cx="48" cy="88" r="5" fill="#fff"/>
                    </svg>
                    <h2>We couldnt complete that!</h2>
                    <h3>{state?.message || "Try entering the donorId carefully again or check your internet connection."}</h3>
                    <button type="button" onClick={() => navigate("/modify")}>Try Again</button>
                </div>
            </div>
        </div>
    );
}
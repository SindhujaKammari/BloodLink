import { useState } from "react";
import { ValidDonors } from "../../API/bloodlinkAPI";
import SearchDonorComponent from "../../Component/SearchDonorComponent.jsx";
import "./SearchDonor.css";
import { useNavigate } from "react-router-dom";
export default function SearchDonors(){
    const navigate = useNavigate();
    let [ formData , setFormData] = useState({
        bloodType:"",
        location:"",
        place:""
    });
    let [listOfDonors , setListOfDonors] = useState([]);
    let [errorMessage, setErrorMessage] = useState("");
    let [hasSearched, setHasSearched] = useState(false);

    function handleChange(event){
        const {name , value } = event.target;
        setFormData((prev)=>({...prev , [name]:value}));
    }

    async function handleSubmit(event){
        event.preventDefault();
        setErrorMessage("");
        setHasSearched(true);
        setListOfDonors([]);
        try{
            const data = await ValidDonors(
                formData.bloodType,
                formData.location,
                formData.location === "all" ? null : formData.place
            );
            setListOfDonors(data);
        }catch(err){
            setErrorMessage(err.message || "Sorry! No donors could be found.");
            navigate("/error");
        }
    }

    return(
    <div className="search-donors" >
        <div  className="search-donors-form-container">
            <form onSubmit={handleSubmit} id="search-donor-form">
                <label htmlFor="bloodType"> Blood Type <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                    <select id="bloodType" name="bloodType" value={formData.bloodType} onChange={handleChange} required>
                        <option value="">Select blood type</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                    </select>
                </label>
                <span className="search-donor-separator" aria-hidden="true">|</span>
                <label htmlFor="location"> Location scope <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                    <select id="location" name="location" value={formData.location} onChange={handleChange} required>
                        <option value="">Select location scope</option>
                        <option value="all">All locations</option>
                        <option value="area">Area</option>
                        <option value="mandal">Mandal</option>
                        <option value="district">District</option>
                    </select>
                </label>
                <span className="search-donor-separator" aria-hidden="true">|</span>
                <label htmlFor="place">
                    Place <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                    <input
                        id="place"
                        type="text"
                        placeholder="Enter an exact area, mandal, or district"
                        name="place"
                        value={formData.place}
                        onChange={handleChange}
                        required={formData.location !== "" && formData.location !== "all"}
                        disabled={formData.location === "all"}
                    />
                </label>
                <button type="submit" id="search-donor-button">Submit</button>
            </form>
        </div>
       
        {errorMessage && <p role="alert">{errorMessage}</p>}
        {listOfDonors.length > 0 ? (
            <ul>
                {listOfDonors.map((donor, index) => (
                    <li key={`${donor.donorName}-${index}`}>
                        <SearchDonorComponent data={donor} />
                    </li>
                ))}
            </ul>
        ) : (
            hasSearched && !errorMessage && <p>No eligible donors found.</p>
        )}
    </div>)
}
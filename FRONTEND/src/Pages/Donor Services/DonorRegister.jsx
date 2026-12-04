import { useState } from "react";
import { DonorRegister as registerDonor } from "../../API/bloodlinkAPI";
import "../Styles.css";
import Reciept from "../../Component/Reciept";

function ModifyDate(lastDonate){
    if(!lastDonate) return "";
    const [year, month, date] = lastDonate.split("-");
    return `${date}-${month}-${year}`;
}

export default function DonorRegister(){
    const [formData, setFormData] = useState({
        donorName: "",
        bloodType:"",
        phoneNum:"",
        donorArea:"",
        donorMandal:"",
        donorDistrict:"",
        lastDonate:""
    });
    const [ DonorOutput , setDonorOutput] = useState(null)

    const [message, setMessage] = useState("");
    const [formVisibility , setFormVisibility] = useState(true);
    const [recieptVisibilty , setRecieptVisibilty] = useState(false);
    

    function handleChanges(event){
        const {name , value} = event.target;
        setFormData( (data)=> ({...data , [name]:value }) );
    }

    async function handleSubmit(event){
        event.preventDefault();
        setMessage("In-progress");
        try {
            const donorData = {
                ...formData,
                lastDonate: ModifyDate(formData.lastDonate)
            };
            const response = await registerDonor(donorData);
            setDonorOutput({ ...donorData, ...response });
            setMessage("Registration successful!");
            setFormData({
                donorName: "",
                bloodType:"",
                phoneNum:"",
                donorArea:"",
                donorMandal:"",
                donorDistrict:"",
                lastDonate:""
            });
            setFormVisibility(false);
            setRecieptVisibilty(true);
        } catch (error) {
            setMessage(error.message || "Registration failed!");
        }
    }

    return(<div id="container"> 
        <form onSubmit={handleSubmit} style={{"display": formVisibility? "block":"none"} }>
            <label htmlFor="donorName">Enter Donor's Name <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                <input id="donorName" type="text" placeholder="Enter DonorName" name="donorName" value={formData.donorName} onChange={handleChanges} required/>
            </label>
            <hr/>

            <label htmlFor="bloodType"> Blood Type <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                <select id="bloodType" name="bloodType" value={formData.bloodType} onChange={handleChanges} required>
                    <option value="" disabled>Select blood type</option>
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
            <hr/>

            <label htmlFor="phoneNum"> Contact (phone Num) <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                <input id="phoneNum" type="text" placeholder="Enter phone number" name="phoneNum" value={formData.phoneNum} onChange={handleChanges} required/>
            </label>
            <hr/>

            <label htmlFor="donorArea"> Enter Area <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                <input id="donorArea" type="text" placeholder="Enter DonorArea" name="donorArea" value={formData.donorArea} onChange={handleChanges}/>
            </label>
            <hr/>

            <label htmlFor="donorMandal"> Enter Mandal <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                <input id="donorMandal" type="text" placeholder="Enter DonorMandal" name="donorMandal" value={formData.donorMandal} onChange={handleChanges}/>
            </label>
            <hr/>

            <label htmlFor="donorDistrict"> Enter District <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                <input id="donorDistrict" type="text" placeholder="Enter DonorDistrict" name="donorDistrict" value={formData.donorDistrict} onChange={handleChanges}/>
            </label>
            <hr/>

            <label htmlFor="lastDonate"> When did you donate your blood ? or is it your first time <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                <input id="lastDonate" type="date" name="lastDonate" value={formData.lastDonate} onChange={handleChanges}/>
            </label>
            <hr/>

            <button type="submit" id="donor-button">Register Donor</button>
            {message && <p role="status">{message}{console.log(message)}</p>}
        </form>
        <div style={{display: recieptVisibilty?"block":"none"}} >
            {DonorOutput && <Reciept DonorData={DonorOutput} RecieverData={null} />}
        </div> 
        
    </div>);
}
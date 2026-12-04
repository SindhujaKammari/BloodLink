import { useState } from "react";
import { DonorUpdate, getDonor } from "../../API/bloodlinkAPI";
import "../Styles.css";
import { useNavigate } from "react-router-dom";
import DonorReciept from "../../Component/Reciept";
import Reciept from "../../Component/Reciept";

export default function ModifyDonor() {
    const navigate = useNavigate();
    let [donorId , setDonorId] = useState("");
    const [formData, setFormData] = useState({
        donorName: "",
        bloodType:"",
        phoneNum:"",
        donorArea:"",
        donorMandal:"",
        donorDistrict:"",
        lastDonate:""
    });

    const [search , setSearch] = useState(true);
    const [formVisibility , setFormVisibility] = useState(false);
    const [donorReciept , setDonorReciept] = useState(false);


    // SUBMIT FUNCTION FOR SEARCH DONOR ID 
    async function handleSearch(event) {
        event.preventDefault();
        
        try {
            const donor = await getDonor(donorId);
            setFormData({
                donorId: donor.donorId || "",
                donorName: donor.donorName || "",
                bloodType: donor.bloodType || "",
                phoneNum: donor.phoneNum || "",
                donorArea: donor.donorArea || "",
                donorMandal: donor.donorMandal || "",
                donorDistrict: donor.donorDistrict || "",
                lastDonate: donor.lastDonate ? donor.lastDonate.split("-").reverse().join("-") : ""
            });
            setFormVisibility(true);
            setSearch(false);
            
        } catch (error) {
            navigate("/error", { state : { message: error.message } });
        }
    }

    //HANDLE CHANGES FUNCTION FOR EACH INDIVIDUAL FORM INPUT TAGS
    function handleChanges(event) {
        const { name, value } = event.target;
        setFormData(data => ({ ...data, [name]: value }));
    }


    //FINAL SUBMIT FUNCTION FOR FORM (THIS IS ONLY AFTER DONOR ID IS VERIFIED)
    async function handleSubmit(event) {
        event.preventDefault();
        try {
            const [year, month, date] = formData.lastDonate.split("-");
            await DonorUpdate(donorId, {
                ...formData,
                lastDonate: formData.lastDonate ? `${date}-${month}-${year}` : ""
            });
            setFormVisibility(false);
            setDonorReciept(true);

        } catch (error) {
            navigate("/error", { state: { message: error.message } });
        }
        
    }

    return(
        <div id="container">
            <form onSubmit={handleSearch} style={{display: search? "block":"none"}}>
                <label htmlFor="donorId">Donor Unique ID <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                    <input id="donorId" type="text" placeholder="Enter Donor Unique Id" value={donorId} name="donorId" onChange={event => setDonorId(event.target.value)} required/>
                </label>
                <hr/>
                <button type="submit">Search</button>
            </form>

            <form onSubmit={handleSubmit} style={{display: formVisibility? "block":"none"}}>
                <label htmlFor="donorName">Donor Name <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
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

                <label htmlFor="phoneNum">Phone Number <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                    <input id="phoneNum" type="text" placeholder="Enter phone number" name="phoneNum" value={formData.phoneNum} onChange={handleChanges} required/>
                </label>
                <hr/>

                <label htmlFor="donorArea">Area <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                    <input id="donorArea" type="text" placeholder="Enter DonorArea" name="donorArea" value={formData.donorArea} onChange={handleChanges}/>
                </label>
                <hr/>

                <label htmlFor="donorMandal">Mandal <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                    <input id="donorMandal" type="text" placeholder="Enter DonorMandal" name="donorMandal" value={formData.donorMandal} onChange={handleChanges}/>
                </label>
                <hr/>

                <label htmlFor="donorDistrict">District <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                    <input id="donorDistrict" type="text" placeholder="Enter DonorDistrict" name="donorDistrict" value={formData.donorDistrict} onChange={handleChanges}/>
                </label>
                <hr/>

                <label htmlFor="lastDonate">Last Donation Date <br/>
                    <input id="lastDonate" type="date" name="lastDonate" value={formData.lastDonate} onChange={handleChanges}/>
                </label>
                <hr/>

                <button type="submit">Update Donor</button>
            </form>

            <div style={{display: donorReciept? "block":"none" }}>
                {<Reciept DonorData={formData} RecieverData={null}/>}
            </div>
        </div>
    )
}
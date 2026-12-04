import { useState } from "react"
import { RecieverRegister as registerReciever } from "../../API/bloodlinkAPI";
import "../Styles.css";
import Reciept from "../../Component/Reciept";

export default function RecieverRegister(){
    const [formData , setFormData] = useState(
        {
            recieverName:"",
            bloodType:"",
            emergencyLevel:"",
            hospitalName:"",
            surgeryType:"",
            recieverArea:"",
            unitRequired:""
        }
    )
    const [msg , setMsg] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [recieverOutput, setRecieverOutput] = useState(null);
    const [recieptVisibilty , setRecieptVisibilty] = useState(false);

    function handleChange(event){
        const {name , value} = event.target ;
        setFormData((prev)=>({ ...prev , [name]:value}) ); 
    }

    async function handleSubmit(event){
        event.preventDefault();
        setMsg("");
        setIsSubmitting(true);
        try {
            const reciever = await registerReciever({
                ...formData,
                unitRequired: Number(formData.unitRequired)
            });
            setRecieverOutput(reciever);
            setFormData({
                recieverName:"",
                bloodType:"",
                emergencyLevel:"",
                hospitalName:"",
                surgeryType:"",
                recieverArea:"",
                unitRequired:""
            });
            setMsg("Completed");
            setRecieptVisibilty(true);
        } catch (error) {
            setMsg(error instanceof Error ? error.message : "Registration failed. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    }
    
    return(<div id="container">
        <form onSubmit={handleSubmit} style={{display: !recieptVisibilty? "block":"none"}}>
            <label htmlFor="recieverName"> Patient's Name <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                <input id="recieverName" type="text" placeholder="Enter Reciever Name" name="recieverName" value={formData.recieverName} onChange={handleChange} required />
            </label>
            <hr/>
            <label htmlFor="bloodType"> Blood Type <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                <select id="bloodType" name="bloodType" value={formData.bloodType} onChange={handleChange} required>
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
            <label htmlFor="emergencyLevel"> Emergency level <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                <select id="emergencyLevel" name="emergencyLevel" value={formData.emergencyLevel} onChange={handleChange} required>
                    <option value="" disabled>Select emergency level</option>
                    <option value="high">high</option>
                    <option value="medium">medium</option>
                    <option value="low">low</option>
                </select>
            </label>
            <hr/>
            <label htmlFor="hospitalName">Hospital Name and Branch(Address) <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                <input id="hospitalName" type="text" placeholder="Enter Hospital Name" name="hospitalName" value={formData.hospitalName} onChange={handleChange} required />
            </label>
            <hr/>
            <label htmlFor="surgeryType"> Surgery <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                <input id="surgeryType" type="text" placeholder="Enter Surgery Name" name="surgeryType" value={formData.surgeryType} onChange={handleChange} required />
            </label>
            <hr/>
            <label htmlFor="recieverArea">Enter Reciever Area <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                <input id="recieverArea" type="text" placeholder="Enter Reciever Area or just hospital Area" name="recieverArea" value={formData.recieverArea} onChange={handleChange} required />
            </label>
            <hr/>
            <label htmlFor="unitRequired">Enter Units Required <span aria-hidden="true" style={{ color: "red", background:"inherit" }}>*</span> <br/>
                <input id="unitRequired" type="number" min="1" placeholder="Enter No of units required for surgery" name="unitRequired" value={formData.unitRequired} onChange={handleChange} required />
            </label>
            <hr/>

            <button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Submitting..." : "Submit"}
            </button>
            {msg && <p role={msg === "Completed" ? "status" : "alert"}>{msg}</p>}
            
        </form>
        
        <div style={{display: recieptVisibilty?"block":"none"}} >
            {recieverOutput && <Reciept DonorData={null} RecieverData={recieverOutput} />}        
        </div>

    </div>)
}
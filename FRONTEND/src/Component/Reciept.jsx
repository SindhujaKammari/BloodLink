import { useNavigate } from "react-router-dom";
import "./Reciept.css";


export default function Reciept({DonorData,RecieverData}){

    const navigate = useNavigate();

    const lastDonateDate = DonorData?.lastDonate
        ? (() => {
            const [day, month, year] = DonorData.lastDonate.split("-").map(Number);
            return new Date(year, month - 1, day);
        })()
        : new Date();
    const nextEligibleDate = new Date(lastDonateDate);
    nextEligibleDate.setMonth(nextEligibleDate.getMonth() + 3);

    const formatDate = (date) => date.toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });
    return(
        <>
            {DonorData ? 
                <div id="DonorData">

                    <div id="title">
                        <p id="bloodTypeIcon">{DonorData.bloodType}</p>
                        <div id="recieptTitle">
                            <h3 >Donor Registration Confirmed</h3>
                            <h5>Registered on {formatDate(lastDonateDate)}</h5>
                        </div>
                    </div>

                    <div id="copy">
                        <div>
                            <h4>Donor Id</h4>
                            <h5>{DonorData.donorId}</h5>
                        </div>
                        <button onClick={() => navigator.clipboard.writeText(DonorData.donorId)} id="copyId">
                                Copy Id
                        </button>
                    </div>
                    <div id="details"> 
                        <div id="name">
                            <span>Name</span>
                            <span>{DonorData.donorName}</span>
                        </div>
                        <hr />
                        <div id="BloodType">
                            <span>BloodType</span>
                            <span>{DonorData.bloodType}</span>
                        </div>
                        <hr />
                        <div id="Area">
                            <span>Area</span>
                            <span>{DonorData.donorArea}</span>
                        </div>
                        <hr />
                        <div id="lastDonate">
                            <span>Last Donate</span>
                            <span>{formatDate(lastDonateDate)}</span>
                        </div>
                        <hr />
                        <div id="nextDonate">
                            <span>Next Donate</span>
                            <span>{formatDate(nextEligibleDate)}</span>
                        </div>
                    </div>

                    <p style={{"font-size":"15px" , "background-color":"white"}}>Keep this ID safe. If you want to update your details then ID will be useful.</p>
                    <button onClick={()=> window.print()} id="printReciept">Print Receipt</button>
                    <button onClick={()=> navigate("/")} id="backToHome">Back to home</button>
                </div> 
                : RecieverData ?
                <div id="RecieverData">
                    <div id="title">
                        <p id="bloodTypeIcon">{RecieverData.bloodType}</p>
                        <div id="recieptTitle">
                            <h3 >Reciever Registration Confirmed</h3>
                            <h5>Requested on {formatDate(new Date())}</h5>
                        </div>
                    </div>

                    <div id="copy">
                        <div>
                            <p>Reciever Id</p>
                            <p>{RecieverData.recieverId}</p>
                        </div>
                        <button onClick={() => navigator.clipboard.writeText(RecieverData.recieverId)} id="copyId">
                                Copy Id
                            </button>
                    </div>

                    <div id="details">
                        <div id="name">
                            <span>Name</span>
                            <span>{RecieverData.recieverName}</span>
                        </div>
                        <hr />
                        <div id="BloodType">
                            <span>BloodType</span>
                            <span>{RecieverData.bloodType}</span>
                        </div>
                        <hr />
                        <div id="emergencyLevel">
                            <span>Emergency Level</span>
                            <span>{RecieverData.emergencyLevel}</span>
                        </div>
                        <hr />
                        <div id="hospitalName">
                            <span>Hospital Name</span>
                            <span>{RecieverData.hospitalName}</span>
                        </div>
                        <hr />
                
                        <div id="unitRequired">
                            <span>Unit Required</span>
                            <span>{RecieverData.unitRequired}</span>
                        </div>
                    </div>
                    <h5 style={{background:"inherit"}}>Please keep this ID safe or take a screenshot of this page.</h5>
                    <button onClick={()=>navigate("/search/donors")} id="findDonors">Find Donors</button>
                    <button onClick={()=> window.print()} id="printReciept">Print Receipt</button>

                </div> : null}
        </>
    );
}
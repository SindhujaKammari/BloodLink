import { useState } from "react";

export default function DonorReciept({DonorOutput}){
    return(
    <div id="DonorRecieptCard">
        <div id="DonorRecieptDiv">
            <p className="DonorRecieptContent">{`Name: ${DonorOutput.donorName}`}</p>
            <p className="DonorRecieptContent">{`ID: ${DonorOutput.donorId}`}</p>
            <p className="DonorRecieptContent">{`BloodType: ${DonorOutput.bloodType}`}</p>
        </div>
    </div>
    )
}
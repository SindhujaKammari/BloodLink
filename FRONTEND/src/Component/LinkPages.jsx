import DonorRegister from "../Pages/Donor Services/DonorRegister";
import ModifyDonor from "../Pages/Donor Services/ModifyDonor";
import { Route, Routes } from "react-router-dom";
import SearchDonors from "../Pages/Donor Services/SearchDonors";
import RecieverRegister from "../Pages/Reciever/RecieverRegister";
import "./Navbar.css"
import ModifyError from "../Pages/Donor Services/ModifyError";
import CommonError from "./CommonError";
import Home from "../Pages/Home";
import SignIn from "../Pages/SignIn";
export default function DonorPage(){
    return(
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/donor/register" element={<DonorRegister/>} />
            <Route path="/modify" element={<ModifyDonor />} />
            <Route path="/search/donors" element={<SearchDonors/>} />
            <Route path="/receiver/register" element={<RecieverRegister/>}/>
            <Route path="/error" element={<ModifyError/>} />
            <Route path="*" element={<CommonError/>}/>
        </Routes>
    )
}
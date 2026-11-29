import "../Pages/Donor Services/SearchDonor.css";

export default function SearchDonorComponent({ data }) {
    return (
        <div className="donor-card-container">
            <p className="donor-card"><strong>Name:</strong> {data.donorName}</p>
            {!data.donorArea? "" :<p className="donor-card"><strong>Area:</strong> {data.donorArea}</p>}
            {!data.donorMandal? "" :<p className="donor-card"><strong>Mandal:</strong> {data.donorMandal}</p>}
            {!data.donorDistrict? "" :<p className="donor-card"><strong>District:</strong> {data.donorDistrict}</p>}
        </div>
    );
}
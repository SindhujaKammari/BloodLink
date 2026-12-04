import { Link } from "react-router-dom";
import "./Home.css";

const steps = [
    {
        number: "1",
        title: "Register",
        description: "Donors save their details after donating and get a personal ID."
    },
    {
        number: "2",
        title: "Search",
        description: "Choose a blood group and a location to see donors who may be available."
    },
    {
        number: "3",
        title: "Stay up to date",
        description: "Use your ID to update your details whenever they change."
    }
];

export default function Home() {
    return (
        <main className="home-page">
            <section className="home-hero" aria-labelledby="home-heading">
                <svg className="home-drop" viewBox="0 0 64 80" aria-hidden="true">
                    <path d="M32 2C32 2 4 35 4 51a28 28 0 0 0 56 0C60 35 32 2 32 2Z" />
                    <path className="home-drop-shine" d="M21 27c-5 7-8 14-8 20" />
                </svg>
                <h2 id="home-heading">Connect blood donors with people who need them</h2>
                <p>
                    BloodLink helps you register as a donor or find donors by blood group and
                    location, so help can reach patients faster.
                </p>
                <div className="home-actions">
                    <Link className="home-button home-button-primary" to="/donor/register">
                        Become a Donor
                    </Link>
                    <Link className="home-button home-button-secondary" to="/search/donors">
                        Find a Donor
                    </Link>
                </div>
            </section>

            <section className="home-steps" aria-label="How BloodLink works">
                {steps.map((step) => (
                    <article className="home-step" key={step.number}>
                        <span className="home-step-number">{step.number}</span>
                        <h3>{step.title}</h3>
                        <p>{step.description}</p>
                    </article>
                ))}
            </section>

            <p className="home-disclaimer">
                Donor phone numbers are not shown in search results. Always confirm a donor&apos;s
                availability and health with a blood bank or doctor.
            </p>
        </main>
    );
}

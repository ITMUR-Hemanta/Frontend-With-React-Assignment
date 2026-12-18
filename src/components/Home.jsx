
import { Link } from "react-router-dom";
import "./Home.css";

const practicals = [
    {
        number: "01",
        title: "React Fundamentals",
        description:
            "Explore JSX, functional components, props, ES6 features and event handling.",
        unit: "UNIT 1",
        path: "/practical-1",
    },
    {
        number: "02",
        title: "State, Hooks & Routing",
        description:
            "Learn state management, React Hooks, controlled forms and navigation.",
        unit: "UNIT 2",
        path: "/practical-2",
    },
    {
        number: "03",
        title: "API Integration",
        description:
            "Work with REST APIs, CRUD operations, responsive design and data handling.",
        unit: "UNIT 3",
        path: "/practical-3",
    },
];

function Home() {
    return (
        <main className="home-container">
            <section className="hero">
                <p className="hero-label">ITM UNIVERSITY • CSE</p>
                <h1>Frontend Development <span>with React</span></h1>
                <p className="hero-description">
                    A collection of three practical implementations covering the
                    fundamentals and core concepts of modern React development.
                </p>
                <a href="#practicals" className="hero-button">
                    Explore Practicals
                </a>
            </section>

            <section className="practicals-section" id="practicals">
                <div className="section-heading">
                    <div>
                        <p className="section-label">COURSEWORK</p>
                        <h2>My Practicals</h2>
                    </div>
                    <p>Three units. Three implementations.</p>
                </div>

                <div className="practical-grid">
                    {practicals.map((practical) => (
                        <article className="practical-card" key={practical.number}>
                            <span className="practical-number">{practical.number}</span>
                            <p className="unit-label">{practical.unit}</p>
                            <h3>{practical.title}</h3>
                            <p className="card-description">{practical.description}</p>
                            <Link to={practical.path} className="card-link">
                                View Practical <span>→</span>
                            </Link>
                        </article>
                    ))}
                </div>
            </section>
        </main>
    );
}

export default Home;

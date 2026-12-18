
import { useState } from "react";
import "./Practical1.css";

const studentData = {
    name: "Alex Morgan",
    initials: "AM",
    course: "B.Tech Computer Science & Engineering",
    university: "ITM University, Raipur",
    semester: "3rd Semester",
    enrollment: "CSE-2026-001",
    email: "alex.morgan@example.com",
    location: "Raipur, Chhattisgarh",
    bio: "A passionate computer science student interested in software development, emerging technologies and creative problem-solving.",
    skills: [
        { name: "HTML", level: 90 },
        { name: "CSS", level: 85 },
        { name: "JavaScript", level: 75 },
        { name: "React", level: 70 },
        { name: "Python", level: 80 },
    ],
    achievements: [
        { icon: "🏆", title: "Academic Excellence", detail: "Consistent academic performance" },
        { icon: "💻", title: "Frontend Developer", detail: "React and web development" },
        { icon: "🚀", title: "Creative Thinker", detail: "Innovation and problem-solving" },
    ],
};

function StatCard({ number, label, icon }) {
    return (
        <div className="stat-card">
            <span className="stat-icon">{icon}</span>
            <h3>{number}</h3>
            <p>{label}</p>
        </div>
    );
}

function ProfileHeader({ student }) {
    return (
        <div className="profile-header">
            <div className="profile-avatar">{student.initials}</div>

            <div className="profile-identity">
                <span className="profile-status">● ACTIVE STUDENT</span>
                <h2>{student.name}</h2>
                <p>{student.course}</p>
                <span className="profile-location">📍 {student.location}</span>
            </div>
        </div>
    );
}

function Overview({ student, showDetails, setShowDetails }) {
    return (
        <>
            <div className="section-title">
                <div>
                    <span className="eyebrow">STUDENT INFORMATION</span>
                    <h3>Personal Overview</h3>
                </div>
            </div>

            <p className="student-bio">{student.bio}</p>

            <div className="details-grid">
                <div className="detail-item">
                    <span>University</span>
                    <strong>{student.university}</strong>
                </div>

                <div className="detail-item">
                    <span>Current Semester</span>
                    <strong>{student.semester}</strong>
                </div>

                <div className="detail-item">
                    <span>Enrollment ID</span>
                    <strong>{student.enrollment}</strong>
                </div>

                <div className="detail-item">
                    <span>Degree</span>
                    <strong>Bachelor of Technology</strong>
                </div>
            </div>

            <button
                className="details-button"
                onClick={() => setShowDetails(!showDetails)}
            >
                {showDetails ? "Hide Contact Details −" : "Show Contact Details +"}
            </button>

            {showDetails && (
                <div className="contact-details">
                    <p><strong>Email:</strong> {student.email}</p>
                    <p><strong>Location:</strong> {student.location}</p>
                </div>
            )}
        </>
    );
}

function Skills({ skills }) {
    return (
        <>
            <div className="section-title">
                <div>
                    <span className="eyebrow">TECHNICAL EXPERTISE</span>
                    <h3>My Skills</h3>
                </div>
            </div>

            <div className="skills-container">
                {skills.map(({ name, level }) => (
                    <div className="skill-item" key={name}>
                        <div className="skill-heading">
                            <strong>{name}</strong>
                            <span>{level}%</span>
                        </div>

                        <div className="skill-track">
                            <div
                                className="skill-progress"
                                style={{ width: `${level}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}

function Achievements({ achievements }) {
    return (
        <>
            <div className="section-title">
                <div>
                    <span className="eyebrow">MILESTONES</span>
                    <h3>Achievements</h3>
                </div>
            </div>

            <div className="achievement-list">
                {achievements.map(({ icon, title, detail }) => (
                    <div className="achievement-item" key={title}>
                        <div className="achievement-icon">{icon}</div>
                        <div>
                            <h4>{title}</h4>
                            <p>{detail}</p>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
}

function Practical1() {
    const [activeTab, setActiveTab] = useState("overview");
    const [showDetails, setShowDetails] = useState(false);

    const { skills, achievements } = studentData;

    return (
        <main className="dashboard-page">
            <section className="dashboard-heading">
                <div>
                    <span className="eyebrow">UNIT 01 / REACT FUNDAMENTALS</span>
                    <h1>Student Profile Dashboard</h1>
                    <p>A modern interactive student profile built with React.</p>
                </div>

                <div className="dashboard-badge">REACT PROJECT 01</div>
            </section>

            <section className="profile-banner">
                <ProfileHeader student={studentData} />

                <div className="banner-footer">
                    <span>STUDENT PORTFOLIO</span>
                    <span>EST. 2026</span>
                </div>
            </section>

            <section className="stats-grid">
                <StatCard icon="📚" number="03" label="Semester" />
                <StatCard icon="⚡" number={skills.length} label="Technical Skills" />
                <StatCard icon="🏅" number={achievements.length} label="Achievements" />
                <StatCard icon="🎯" number="100%" label="Learning Focus" />
            </section>

            <section className="profile-content">
                <div className="tab-navigation">
                    <button
                        className={activeTab === "overview" ? "active-tab" : ""}
                        onClick={() => setActiveTab("overview")}
                    >
                        Overview
                    </button>

                    <button
                        className={activeTab === "skills" ? "active-tab" : ""}
                        onClick={() => setActiveTab("skills")}
                    >
                        Skills
                    </button>

                    <button
                        className={activeTab === "achievements" ? "active-tab" : ""}
                        onClick={() => setActiveTab("achievements")}
                    >
                        Achievements
                    </button>
                </div>

                <div className="tab-content">
                    {activeTab === "overview" && (
                        <Overview
                            student={studentData}
                            showDetails={showDetails}
                            setShowDetails={setShowDetails}
                        />
                    )}

                    {activeTab === "skills" && <Skills skills={skills} />}

                    {activeTab === "achievements" && (
                        <Achievements achievements={achievements} />
                    )}
                </div>
            </section>

            <footer className="dashboard-footer">
                <span>STUDENT PROFILE DASHBOARD</span>
                <span>POWERED BY REACT & JSX</span>
            </footer>
        </main>
    );
}

export default Practical1;

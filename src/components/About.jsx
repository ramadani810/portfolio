
import {
    GraduationCap,
    Code2,
    MapPin,
} from "lucide-react";

function About() {
    return (
        <section className="about section-container" id="about">
            <div className="about-editorial">

                {/* VERTICAL SIDEBAR */}
                <aside className="about-rail">
                    <span>PORTFOLIO — 2026</span>
                    <span>PROFILE / 01</span>
                </aside>

                {/* LEFT IDENTITY PANEL */}
                <div className="about-identity">
                    <div className="about-identity-top">
                        <span>DEVELOPER IDENTITY</span>
                        <span>01 — 04</span>
                    </div>

                    <div className="about-identity-main">
                        <div className="about-code-symbol">
                            {"</>"}
                        </div>

                        <div className="about-brand">
                            <span>dev.</span>
                            <span>PERSONAL PORTFOLIO</span>
                        </div>
                    </div>

                    <div className="about-tech">
                        <span>TECHNOLOGIES</span>

                        <div className="about-tech-list">
                            <span>React</span>
                            <span>Laravel</span>
                            <span>JavaScript</span>
                            <span>VS Code</span>
                        </div>
                    </div>

                    <div className="about-identity-footer">
                        <span>DESIGNING & BUILDING</span>
                        <span>DIGITAL EXPERIENCES.</span>
                    </div>
                </div>

                {/* RIGHT PROFILE PANEL */}
                <main className="about-profile">
                    <div className="about-profile-top">
                        <span>ABOUT ME / 001</span>
                        <span>INFORMATICS ENGINEERING</span>
                    </div>

                    <div className="about-profile-content">
                        <p className="about-kicker">
                            GET TO KNOW ME
                        </p>

                        <h2>
                            NUR SYAHRUR
                            <span>RAMADANI.</span>
                        </h2>

                        <p className="about-role">
                            INFORMATICS STUDENT
                            <span>/</span>
                            FREELANCE WEB DEVELOPER
                        </p>

                        <div className="about-divider" />

                        <p className="about-description">
                            Halo, saya Nur Syahrur Ramadani, mahasiswa
                            Teknik Informatika yang memiliki ketertarikan
                            pada pengembangan website dan teknologi digital.
                        </p>

                        <p className="about-description">
                            Saya senang mempelajari teknologi baru dan
                            membangun solusi digital yang fungsional,
                            responsif, serta mudah digunakan.
                        </p>
                    </div>

                    <div className="about-details">
                        <div className="about-detail-item">
                            <GraduationCap size={20} />

                            <div>
                                <span>EDUCATION</span>
                                <h3>ITB Asia Malang</h3>
                                <p>2024 — Present</p>
                            </div>
                        </div>

                        <div className="about-detail-item">
                            <Code2 size={20} />

                            <div>
                                <span>INTEREST</span>
                                <h3>Web Development</h3>
                                <p>Frontend & Backend</p>
                            </div>
                        </div>

                        <div className="about-detail-item">
                            <MapPin size={20} />

                            <div>
                                <span>LOCATION</span>
                                <h3>Malang, Indonesia</h3>
                                <p>East Java</p>
                            </div>
                        </div>
                    </div>

                    <div className="about-profile-footer">
                        <span>INDEPENDENTLY LEARNING.</span>
                        <span>ALWAYS BUILDING.</span>
                    </div>
                </main>
            </div>
        </section>
    );
}

export default About;

import { ArrowUpRight } from "lucide-react";
import heroPortrait from "../assets/PORTFOLIO.png";

function Hero() {
    return (
        <section className="hero" id="home">
            <div className="hero-watermark" aria-hidden="true">
                PORTFOLIO
            </div>

            <div className="hero-content reveal-left">
                <h1>
                    NUR SYAHRUR
                    <br />
                    <span>RAMADANI</span>
                </h1>

                <p className="eyebrow">
                    WEB DEVELOPER &amp; INFORMATICS STUDENT
                </p>

                <div className="hero-actions">
                    <a href="#projects" className="btn-primary">
                        Explore Projects
                        <ArrowUpRight size={17} />
                    </a>

                    <a href="#contact" className="btn-secondary">
                        Contact Me
                    </a>
                </div>
            </div>

            <div className="hero-portrait-wrap">
                <img
                    src={heroPortrait}
                    alt="Nur Syahrur Ramadani"
                    className="hero-portrait"
                />
            </div>

            <div className="hero-visual reveal-right">
                <div className="hero-stats">
                    <div className="hero-stat-item">
                        <strong>2024</strong>
                        <span>INFORMATICS<br />STUDENT</span>
                    </div>

                    <div className="hero-stat-item">
                        <strong>12</strong>
                        <span>CLIENT<br />PROJECTS</span>
                    </div>

                    <div className="hero-stat-item">
                        <strong>10+</strong>
                        <span>TOOLS &amp;<br />TECHNOLOGIES</span>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Hero;

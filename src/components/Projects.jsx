import antreanImage from "../assets/projects/antrean.png";
import masjidImage from "../assets/projects/masjid.png";

import {
    ArrowUpRight,
    Globe,
    LayoutDashboard,
} from "lucide-react";

function Projects() {
    const projects = [
        {
            number: "01",
            title: "Sistem Antrean Tusuk Jari",
            category: "Web Application",
            image: antreanImage,
            description:
                "Aplikasi pendaftaran antrean online dengan dashboard admin, pengelolaan pasien, dan laporan PDF.",
            tech: ["Laravel", "PHP", "MySQL", "JavaScript"],
            icon: LayoutDashboard,
            link: "https://antrean.infinityfreeapp.com",
        },
        {
            number: "02",
            title: "Website Masjid",
            category: "Website Development",
            image: masjidImage,
            description:
                "Website informasi masjid yang dikembangkan untuk membantu penyampaian informasi secara digital.",
            tech: ["HTML", "CSS", "JavaScript"],
            icon: Globe,
            link: "https://masjidannuurasrikaton.my.id/",
        },
    ];

    return (
        <section className="projects section-container" id="projects">
            <div className="section-heading">
                <p className="section-eyebrow">SELECTED WORKS</p>
                <h2>
                    Featured <span>Projects.</span>
                </h2>
                <p>
                    Beberapa proyek yang pernah saya kerjakan.
                </p>
            </div>

            <div className="projects-grid">
                {projects.map((project) => {
                    const Icon = project.icon;

                    return (
                        <article
                            className="project-card reveal"
                            key={project.number}
                        >
                            <div className="project-preview">
                                <img
                                    src={project.image}
                                    alt={`Preview ${project.title}`}
                                    className="project-image"
                                />

                                <div className="project-preview-top">
                                    <span>
                                        PROJECT / {project.number}
                                    </span>
                                    <Icon size={22} />
                                </div>

                                <span className="project-preview-label">
                                    {project.category}
                                </span>
                            </div>

                            <div className="project-info">
                                <span className="project-number">
                                    {project.number} / {project.category}
                                </span>

                                <h3>{project.title}</h3>

                                <p>{project.description}</p>

                                <div className="project-tech">
                                    {project.tech.map((tech) => (
                                        <span key={tech}>{tech}</span>
                                    ))}
                                </div>

                                {project.link && (
                                    <a
                                        href={project.link}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="project-link"
                                    >
                                        Visit Project
                                        <ArrowUpRight size={17} />
                                    </a>
                                )}
                            </div>
                        </article>
                    );
                })}
            </div>
        </section>
    );
}

export default Projects;

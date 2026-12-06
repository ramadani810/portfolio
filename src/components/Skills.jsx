import {
    SiHtml5,
    SiCss,
    SiJavascript,
    SiReact,
    SiPhp,
    SiLaravel,
    SiMysql,
    SiGit,
    SiGithub,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";

function Skills() {
    const skillGroups = [
        {
            number: "01",
            title: "Frontend",
            description: "Building the visual side of the web.",
            skills: [
                { name: "HTML", icon: SiHtml5, color: "#E34F26" },
                { name: "CSS", icon: SiCss, color: "#1572B6" },
                { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
                { name: "React", icon: SiReact, color: "#61DAFB" },
            ],
        },
        {
            number: "02",
            title: "Backend & Database",
            description: "Building application logic and managing data.",
            skills: [
                { name: "PHP", icon: SiPhp, color: "#777BB4" },
                { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
                { name: "MySQL", icon: SiMysql, color: "#4479A1" },
            ],
        },
        {
            number: "03",
            title: "Tools",
            description: "Tools for development and collaboration.",
            skills: [
                { name: "Git", icon: SiGit, color: "#F05032" },
                { name: "GitHub", icon: SiGithub, color: "#E5E7EB" },
                { name: "VS Code", icon: VscVscode, color: "#007ACC" },
            ],
        },
    ];

    return (
        <section className="skills section-container" id="skills">
            <div className="skills-heading">
                <div className="section-heading">
                    <p className="section-eyebrow">MY TOOLKIT / 03</p>
                    <h2>Tech Stack<span>.</span></h2>
                </div>

                <p className="skills-intro">
                    Teknologi dan tools yang saya gunakan untuk
                    membangun serta mengembangkan aplikasi web.
                </p>
            </div>

            <div className="skills-groups">
                {skillGroups.map((group) => (
                    <div className="skill-group reveal" key={group.number}>
                        <div className="skill-group-heading">
                            <span>{group.number}</span>
                            <div>
                                <h3>{group.title}</h3>
                                <p>{group.description}</p>
                            </div>
                        </div>

                        <div className="skill-list">
                            {group.skills.map((skill) => {
                                const Icon = skill.icon;

                                return (
                                    <div className="skill-item" key={skill.name}>
                                        <Icon
                                            className="skill-logo"
                                            style={{ color: skill.color }}
                                        />
                                        <span>{skill.name}</span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            <div className="skills-footer">
                <span>ALWAYS LEARNING</span>
                <span>Exploring new technologies and improving my skills.</span>
            </div>
        </section>
    );
}

export default Skills;

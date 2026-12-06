import {
    SiHtml5,
    SiCss,
    SiJavascript,
    SiPhp,
    SiLaravel,
    SiReact,
    SiMysql,
    SiGit,
    SiGithub,
    SiXampp,
} from "react-icons/si";

import { Code2, Monitor, Server } from "lucide-react";
import { VscVscode } from "react-icons/vsc";
import {
    CodeXml,
    MonitorSmartphone,
    Database,
} from "lucide-react";
const items = [
    { label: "WEB DEVELOPER", type: "role", icon: CodeXml },
    { label: "FRONTEND DEVELOPER", type: "role", icon: MonitorSmartphone },
    { label: "BACKEND DEVELOPER", type: "role", icon: Database },
    { label: "HTML", icon: SiHtml5, color: "#E34F26" },
    { label: "CSS", icon: SiCss, color: "#1572B6" },
    { label: "JAVASCRIPT", icon: SiJavascript, color: "#F7DF1E" },
    { label: "PHP", icon: SiPhp, color: "#777BB4" },
    { label: "LARAVEL", icon: SiLaravel, color: "#FF2D20" },
    { label: "REACT", icon: SiReact, color: "#61DAFB" },
    { label: "MYSQL", icon: SiMysql, color: "#4479A1" },
    { label: "XAMPP", icon: SiXampp, color: "#FB7A24" },
    { label: "GIT", icon: SiGit, color: "#F05032" },
    { label: "GITHUB", icon: SiGithub, color: "#E5E7EB" },
    { label: "VS CODE", icon: VscVscode, color: "#007ACC" },
];

function Marquee() {
    return (
        <section className="marquee">
            <div className="marquee-heading">
                <span className="marquee-line"></span>
                <span>TECH STACK & EXPERTISE</span>
                <span className="marquee-line"></span>
            </div>

            <div className="marquee-track">
                {[...items, ...items].map((item, index) => {
                    const Icon = item.icon;

                    return (
                        <div
                            className={`marquee-item ${item.type || "tool"}`}
                            key={index}
                        >
                            <Icon
                                className="marquee-icon"
                                size={23}
                                color={item.color || "#60A5FA"}
                                style={{
                                    color: item.color || "#60A5FA",
                                }}
                            />

                            <span>{item.label}</span>

                            <span className="marquee-dot"></span>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}

export default Marquee;

import {
    ArrowUpRight,
    Mail,
} from "lucide-react";

import {
    SiGithub,
    SiWhatsapp,
    SiInstagram,
} from "react-icons/si";

function Contact() {
    const contacts = [
    {
        label: "WhatsApp",
        detail: "Let's talk about your project",
        icon: SiWhatsapp,
        link: "https://wa.me/6289601172878",
        color: "#25D366",
    },
    {
        label: "Email",
        detail: "Send me an email",
        icon: Mail,
        link: "mailto:nursyahrur21@gmail.com",
        color: "#60A5FA",
    },
    {
        label: "GitHub",
        detail: "Explore my repositories",
        icon: SiGithub,
        link: "https://github.com/ramadani810",
        color: "#E5E7EB",
    },

    
    {
    label: "Instagram",
    detail: "Connect with me on Instagram",
    icon: SiInstagram,
    link: "https://www.instagram.com/zyahrurr?gwpx=ZjA0OGxtbHI3ZHB5",
    color: "#E4405F",
},
];

    return (
        <section className="contact section-container" id="contact">
            <div className="contact-content">
                <p className="section-eyebrow">
                    HAVE A PROJECT IN MIND?
                </p>

                <h2>
                    Let's build something
                    <span> great together.</span>
                </h2>

                <p className="contact-description">
                    Punya ide atau proyek yang ingin dikembangkan?
                    Mari berdiskusi dan wujudkan menjadi solusi digital
                    yang bermanfaat.
                </p>
            </div>

            <div className="contact-links">
                {contacts.map((contact) => {
                    const Icon = contact.icon;

                    return (
                        <a
                            href={contact.link}
                            target="_blank"
                            rel="noreferrer"
                            className="contact-item"
                            key={contact.label}
                        >
                            <div className="contact-item-icon">
                                <Icon size={21} style={{ color: contact.color }} />
                            </div>

                            <div className="contact-item-info">
                                <h3>{contact.label}</h3>
                                <p>{contact.detail}</p>
                            </div>

                            <ArrowUpRight size={20} />
                        </a>
                    );
                })}
            </div>
        </section>
    );
}

export default Contact;

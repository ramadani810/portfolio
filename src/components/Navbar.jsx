import { useEffect, useState } from "react";
import {
    CodeXml,
    House,
    UserRound,
    FolderKanban,
    Code2,
    Mail,
} from "lucide-react";

const navItems = [
    { label: "Beranda", href: "#home", id: "home", icon: House },
    { label: "Tentang", href: "#about", id: "about", icon: UserRound },
    { label: "Proyek", href: "#projects", id: "projects", icon: FolderKanban },
    { label: "Keahlian", href: "#skills", id: "skills", icon: Code2 },
    { label: "Kontak", href: "#contact", id: "contact", icon: Mail },
];

function Navbar() {
    const [activeSection, setActiveSection] = useState("home");
    const [isScrolled, setIsScrolled] = useState(false);

    // Mendeteksi section yang sedang aktif
    useEffect(() => {
        const sections = navItems
            .map((item) => document.getElementById(item.id))
            .filter(Boolean);

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleSections = entries.filter(
                    (entry) => entry.isIntersecting
                );

                if (visibleSections.length > 0) {
                    const currentSection = visibleSections.reduce(
                        (closest, entry) => {
                            const closestDistance = Math.abs(
                                closest.boundingClientRect.top -
                                window.innerHeight * 0.35
                            );

                            const currentDistance = Math.abs(
                                entry.boundingClientRect.top -
                                window.innerHeight * 0.35
                            );

                            return currentDistance < closestDistance
                                ? entry
                                : closest;
                        }
                    );

                    setActiveSection(currentSection.target.id);
                }
            },
            {
                rootMargin: "-20% 0px -65% 0px",
            }
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    // Mendeteksi posisi scroll
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return (
        <>
            <header className={`navbar ${isScrolled ? "is-scrolled" : ""}`}>
                <a href="#home" className="brand" aria-label="Beranda">
                    <CodeXml size={30} strokeWidth={2.2} />
                    <span>
                        dev<span className="brand-dot">.</span>
                    </span>
                </a>

                <nav className="nav-links">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeSection === item.id;

                        return (
                            <a
                                key={item.id}
                                href={item.href}
                                className={`nav-item ${isActive ? "active" : ""}`}
                                aria-current={isActive ? "location" : undefined}
                            >
                                <Icon size={20} strokeWidth={1.9} />
                                <span>{item.label}</span>
                            </a>
                        );
                    })}
                </nav>
            </header>

            <nav className="mobile-nav">
                {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = activeSection === item.id;

                    return (
                        <a
                            key={item.id}
                            href={item.href}
                            className={`mobile-nav-item ${isActive ? "active" : ""}`}
                            aria-current={isActive ? "location" : undefined}
                        >
                            <Icon size={21} strokeWidth={1.8} />
                            <span>{item.label}</span>
                        </a>
                    );
                })}
            </nav>
        </>
    );
}

export default Navbar;

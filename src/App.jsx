import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Contact from "./components/Contact";
import Marquee from "./components/Marquee";

import useReveal from "./hooks/useReveal";

import "./App.css";

function App() {
    useReveal();

    return (
        <>
            <Navbar />
            <main>
                <Hero />
                <Marquee />
                <About />
                <Projects />
                <Skills />
                <Contact />
            </main>
        </>
    );
}

export default App;

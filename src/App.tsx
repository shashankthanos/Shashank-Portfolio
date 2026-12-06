import { useEffect, useState } from "react";
import "./App.css";
import Navbar from "./Components/Navbar";
import Intro from "./Components/Intro";
import Home from "./Components/Home";
import About from "./Components/About";
import Resume from "./Components/Resume";
import Projects from "./Components/Projects";
import Skills from "./Components/Skills";
import Contact from "./Components/Contact";

// Section ids, in page order (same list as in Navbar.tsx)
const SECTIONS = ["home", "about", "resume", "projects", "skills", "contact"] as const;

function App() {
    const [introActive, setIntroActive] = useState(true);

    // Old links like /about or /#about → scroll to that section on load
    useEffect(() => {
        const fromPath = window.location.pathname.replace(/^\/+|\/+$/g, "");
        const fromHash = window.location.hash.replace("#", "");
        const target = (SECTIONS as readonly string[]).includes(fromHash)
            ? fromHash
            : (SECTIONS as readonly string[]).includes(fromPath)
            ? fromPath
            : "";

        if (fromPath) {
            // Clean the address to "/" (or "/#section") without reloading
            window.history.replaceState(null, "", target ? `/#${target}` : "/");
        }
        if (target) {
            // Wait a moment so every section has rendered and has its height
            const t = setTimeout(() => {
                document.getElementById(target)?.scrollIntoView({ behavior: "auto" });
            }, 50);
            return () => clearTimeout(t);
        }
    }, []);

    return (
        <>
            <Navbar hidden={introActive} />
            <main>
                <Intro
                    name="SHASHANK"
                    tagline="REACT.JS DEVELOPER"
                    subline="Building interfaces worth watching"
                    onActiveChange={setIntroActive}
                />
                <section id="home">
                    <Home />
                </section>
                <About />
                <Resume />
                <Projects />
                <Skills />
                <Contact />
            </main>
        </>
    );
}

export default App;
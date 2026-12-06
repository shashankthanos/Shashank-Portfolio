import type React from "react";
import { useEffect, useRef, useState } from "react";
import profilePic from "../Assets/linkdn.png";
import "../Styles/Home.css";

const BG_WORD = "DEVELOPER".split("");

const Home = () => {
    const layoutRef = useRef<HTMLDivElement>(null);
    const [inView, setInView] = useState(false);

    useEffect(() => {
        const el = layoutRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => setInView(entry.isIntersecting),
            { rootMargin: "0px 0px -50% 0px", threshold: 0 }
        );
        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    return (
        <div
            ref={layoutRef}
            id="home"
            className={`home-layout ${inView ? "in-view" : ""}`}
        >
            <svg className="home-bg-text" viewBox="-60 -10 1120 180" aria-hidden="true">
                {BG_WORD.map((ch, i) => (
                    <text
                        key={i}
                        className="bg-letter"
                        x={55 + i * 111}
                        y="130"
                        textAnchor="middle"
                        style={{ "--i": i } as React.CSSProperties}
                    >
                        {ch}
                    </text>
                ))}
            </svg>

            <div className="home-photo">
                <img src={profilePic} alt="Shashank" />
            </div>

            <div className="sub-text">
                <p className="sub-heading">
                    I specialize in creating responsive user interfaces using{" "}
                    <strong>React, TypeScript, Redux Toolkit</strong>, and{" "}
                    <strong>Styled Components</strong>. I have hands-on experience working
                    with modern tools like <strong>Vite</strong>, REST APIs, and design
                    systems to deliver clean, maintainable, and user-friendly solutions.
                </p>
            </div>

            <div className="main-text">
                <p className="heading">Hey, I'm Shashank</p>
                <p className="sub-heading">
                    I am a passionate <strong>React.js Developer</strong> with over{" "}
                    <strong>2+ years of experience</strong> in building scalable,
                    high-performance web applications.
                </p>
            </div>
        </div>
    );
};

export default Home;
import React, { useEffect, useRef } from "react";
import "../Styles/About.css";

const BG_WORD = "ABOUT".split("");

const STATS = [
    { value: "2+", label: "Years Experience" },
    { value: "2", label: "Enterprise Products" },
    { value: "1", label: "Feature Owned End-to-End" },
    { value: "4", label: "Languages Spoken" },
];

const EXPERIENCE = {
    role: "Junior React JS Developer",
    company: "eReleGo Technologies Pvt. Ltd.",
    period: "June 2024 – Present",
    location: "Bangalore, India",
    points: [
        "Build and maintain user-facing features with React JS and TypeScript.",
        "Turn design requirements into responsive, pixel-perfect, reusable components.",
        "Integrate REST APIs to render dynamic data across application screens.",
        "Designed and independently shipped the Custom Sidebar Builder in Crafter — from requirement to release.",
    ],
};

const STRENGTHS = [
    "Component-Based Architecture",
    "Pixel-Perfect UI",
    "REST API Integration",
    "Reusable Components",
    "Code Reviews",
    "Agile Teams",
];

const LANGUAGES = ["English", "Telugu", "Kannada", "Hindi"];

const About = () => {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const root = sectionRef.current;
        if (!root) return;
        const items = root.querySelectorAll<HTMLElement>(".reveal");
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.15 }
        );
        items.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    return (
        <section className="about-layout" id="about" ref={sectionRef}>
            <svg className="about-bg-text" viewBox="0 0 620 180" aria-hidden="true">
                {BG_WORD.map((ch, i) => (
                    <text
                        key={i}
                        className="about-bg-letter"
                        x={70 + i * 120}
                        y="140"
                        textAnchor="middle"
                        style={{ "--i": i } as React.CSSProperties}
                    >
                        {ch}
                    </text>
                ))}
            </svg>

            <div className="about-container">
                <header className="about-header reveal">
                    <span className="about-eyebrow">
                        <span className="eyebrow-line" /> Get to know me <span className="eyebrow-line" />
                    </span>
                    <h2 className="about-title">
                        About <span>Me</span>
                    </h2>
                </header>

                <div className="about-intro">
                    <div className="intro-text reveal">
                        <p className="intro-lead">
                            I'm <strong>V Shashank</strong>, a Frontend Developer who turns designs into
                            <span className="accent"> fast, responsive, pixel-perfect</span> interfaces.
                        </p>
                        <p>
                            With <strong>2+ years</strong> of hands-on experience in <strong>React JS</strong> and{" "}
                            <strong>TypeScript</strong>, I build user-facing features and integrate{" "}
                            <strong>REST APIs</strong> to power dynamic, data-driven screens. I work closely
                            with Product, Design and Backend teams to ship features end-to-end.
                        </p>
                        <p>
                            I care about clean, reusable, maintainable code — and I bring an ownership
                            mindset to everything I build, with the goal of growing into a strong product
                            engineer.
                        </p>
                    </div>

                    <div className="stats-grid">
                        {STATS.map((s, i) => (
                            <div
                                className="stat-card reveal"
                                key={s.label}
                                style={{ "--d": `${i * 0.1}s` } as React.CSSProperties}
                            >
                                <span className="stat-value">{s.value}</span>
                                <span className="stat-label">{s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="about-grid">
                    <div className="about-side">
                        <article className="about-card reveal">
                            <h3 className="card-heading">
                                <span className="card-index">01</span> Education
                            </h3>
                            <h4 className="edu-degree">Bachelor of Technology (B.Tech)</h4>
                            <p className="edu-school">MITS College, Madanapalle, Andhra Pradesh</p>
                            <span className="pill">Graduated 2023</span>
                        </article>

                        <article className="about-card languages-card reveal">
                            <h3 className="card-heading">
                                <span className="card-index">02</span> Languages
                            </h3>
                            <div className="chip-row">
                                {LANGUAGES.map((l) => (
                                    <span className="chip" key={l}>
                                        {l}
                                    </span>
                                ))}
                            </div>
                        </article>
                    </div>
                    <article className="about-card experience-card reveal">
                        <h3 className="card-heading">
                            <span className="card-index">03</span> Experience
                        </h3>
                        <div className="timeline">
                            <div className="timeline-dot" />
                            <div className="timeline-body">
                                <div className="timeline-top">
                                    <h4>{EXPERIENCE.role}</h4>
                                    <span className="pill">{EXPERIENCE.period}</span>
                                </div>
                                <p className="timeline-company">
                                    {EXPERIENCE.company} · {EXPERIENCE.location}
                                </p>
                                <ul>
                                    {EXPERIENCE.points.map((p) => (
                                        <li key={p}>{p}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </article>
                </div>

                <div className="strengths reveal" aria-label="Strengths">
                    <div className="strengths-track">
                        {[...STRENGTHS, ...STRENGTHS].map((s, i) => (
                            <span className="strength" key={i} aria-hidden={i >= STRENGTHS.length}>
                                {s} <span className="strength-sep">✦</span>
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
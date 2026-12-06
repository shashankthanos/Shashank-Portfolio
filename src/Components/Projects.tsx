import React, { useEffect, useRef } from "react";
import "../Styles/Projects.css";

const BG_WORD = "PROJECTS".split("");

type Project = {
    id: string;
    name: string;
    tag: string;
    summary: string;
    role: string;
    points: string[];
    stack: string[];
    liveUrl: string; // paste the real URL here — the button hides while empty
    loginRequired: boolean;
    image?: string; // add a screenshot later: import it and set it here
    mock: "builder" | "lms";
};

const PROJECTS: Project[] = [
    {
        id: "01",
        name: "Crafter",
        tag: "Low Code / No Code Platform",
        summary:
            "A platform that lets non-technical users build fully functional web applications through a visual drag-and-drop interface — no code required.",
        role: "Owned the Custom Sidebar feature end-to-end",
        points: [
            "Solely built the Custom Sidebar Builder — users design, configure and personalise sidebar navigation end-to-end.",
            "Improved modularity and component reusability with a scalable React architecture.",
            "Built reusable, responsive components in TypeScript with clean-code practices and peer reviews.",
            "Worked with Product, Design and Backend teams to take features from requirement to release.",
        ],
        stack: ["React JS", "TypeScript", "JavaScript", "HTML5", "CSS3"],
        liveUrl: "",
        loginRequired: true,
        mock: "builder",
    },
    {
        id: "02",
        name: "Quility LMS",
        tag: "US Client · Enterprise",
        summary:
            "An enterprise-grade Learning Management System for US-based clients, built on top of the Crafter Low Code platform.",
        role: "Built course & learner UI modules",
        points: [
            "Built UI modules for course listings, learner dashboards and content management.",
            "Integrated REST APIs to fetch and render dynamic course and learner data.",
            "Ensured cross-browser compatibility and responsive design across all device sizes.",
            "Worked in an agile, cross-functional team — debugging and following frontend best practices.",
        ],
        stack: ["React JS", "TypeScript", "HTML5", "CSS3", "REST APIs"],
        liveUrl: "",
        loginRequired: true,
        mock: "lms",
    },
];

/* ---------- Code-drawn mock-ups (used until screenshots are added) ---------- */
const BuilderMock = () => (
    <div className="mock mock-builder" aria-hidden="true">
        <div className="mb-sidebar">
            <span className="mb-logo" />
            {[0, 1, 2, 3, 4].map((i) => (
                <span key={i} className={`mb-nav ${i === 1 ? "active" : ""}`} />
            ))}
        </div>
        <div className="mb-canvas">
            <div className="mb-row">
                <span className="mb-block w60" />
                <span className="mb-block w40" />
            </div>
            <div className="mb-row">
                <span className="mb-block w100 tall" />
            </div>
            <div className="mb-row">
                <span className="mb-block w33" />
                <span className="mb-block w33" />
                <span className="mb-block w33 drop" />
            </div>
            <span className="mb-dragging" />
            <span className="mb-cursor" />
        </div>
        <div className="mb-panel">
            <span className="mb-panel-title" />
            {[0, 1, 2, 3].map((i) => (
                <span key={i} className="mb-widget" />
            ))}
        </div>
    </div>
);

const LmsMock = () => (
    <div className="mock mock-lms" aria-hidden="true">
        <div className="ml-top">
            <span className="ml-title" />
            <span className="ml-avatar" />
        </div>
        <div className="ml-stats">
            {[72, 45, 90].map((v, i) => (
                <div className="ml-stat" key={i}>
                    <span className="ml-ring" style={{ "--p": v } as React.CSSProperties} />
                    <span className="ml-line" />
                </div>
            ))}
        </div>
        <div className="ml-courses">
            {[80, 55, 30].map((v, i) => (
                <div className="ml-course" key={i}>
                    <span className="ml-thumb" />
                    <div className="ml-course-body">
                        <span className="ml-line long" />
                        <span className="ml-line" />
                        <span className="ml-progress">
                            <span style={{ "--w": `${v}%` } as React.CSSProperties} />
                        </span>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const Projects = () => {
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
        <section className="projects-layout" id="projects" ref={sectionRef}>
            <svg className="projects-bg-text" viewBox="0 0 960 180" aria-hidden="true">
                {BG_WORD.map((ch, i) => (
                    <text
                        key={i}
                        className="projects-bg-letter"
                        x={60 + i * 120}
                        y="140"
                        textAnchor="middle"
                        style={{ "--i": i } as React.CSSProperties}
                    >
                        {ch}
                    </text>
                ))}
            </svg>

            <div className="projects-container">
                <header className="projects-header reveal">
                    <span className="projects-eyebrow">
                        <span className="eyebrow-line" /> What I've built <span className="eyebrow-line" />
                    </span>
                    <h2 className="projects-title">
                        My <span>Projects</span>
                    </h2>
                </header>

                <div className="projects-list">
                    {PROJECTS.map((p, idx) => (
                        <article
                            key={p.id}
                            className={`project-card reveal ${idx % 2 === 1 ? "reverse" : ""}`}
                        >
                            {/* Visual */}
                            <div className="project-visual">
                                <div className="window">
                                    <div className="window-bar">
                                        <span className="dot" />
                                        <span className="dot" />
                                        <span className="dot" />
                                        <span className="window-url">{p.name.toLowerCase().replace(/\s+/g, "-")}.app</span>
                                    </div>
                                    <div className="window-body">
                                        {p.image ? (
                                            <img src={p.image} alt={`${p.name} screenshot`} loading="lazy" />
                                        ) : p.mock === "builder" ? (
                                            <BuilderMock />
                                        ) : (
                                            <LmsMock />
                                        )}
                                    </div>
                                </div>
                                <span className="project-number" aria-hidden="true">
                                    {p.id}
                                </span>
                            </div>

                            {/* Details */}
                            <div className="project-details">
                                <span className="project-tag">{p.tag}</span>
                                <h3 className="project-name">{p.name}</h3>
                                <p className="project-summary">{p.summary}</p>

                                <div className="project-role">
                                    <span className="role-label">My role</span>
                                    <span className="role-value">{p.role}</span>
                                </div>

                                <ul className="project-points">
                                    {p.points.map((pt) => (
                                        <li key={pt}>{pt}</li>
                                    ))}
                                </ul>

                                <div className="project-stack">
                                    {p.stack.map((s) => (
                                        <span key={s} className="stack-chip">
                                            {s}
                                        </span>
                                    ))}
                                </div>

                                <div className="project-actions">
                                    {p.liveUrl && (
                                    <a
                                        className="btn-live"
                                        href={p.liveUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                    >
                                        Live Site
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path d="M7 17 17 7M9 7h8v8" />
                                        </svg>
                                    </a>
                                    )}
                                    {p.loginRequired && (
                                        <span className="login-note">
                                            <svg viewBox="0 0 24 24" aria-hidden="true">
                                                <rect x="5" y="11" width="14" height="10" rx="2" />
                                                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
                                            </svg>
                                            Login required · client project
                                        </span>
                                    )}
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
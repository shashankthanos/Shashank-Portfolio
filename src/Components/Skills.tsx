import React, { useEffect, useRef } from "react";
import type { IconType } from "react-icons";
import {
    SiReact,
    SiJavascript,
    SiTypescript,
    SiHtml5,
    SiCss,
    SiRedux,
    SiStyledcomponents,
    SiTailwindcss,
    SiVite,
    SiGit,
    SiGithub,
    SiNpm,
    SiPostman,
    SiFigma,
} from "react-icons/si";
import { TbBrandVscode, TbApi } from "react-icons/tb";
import "../Styles/Skills.css";

const BG_WORD = "SKILLS".split("");

type Skill = { name: string; icon: IconType; color: string };
type Group = { id: string; title: string; subtitle: string; skills: Skill[] };

const GROUPS: Group[] = [
    {
        id: "01",
        title: "Core Stack",
        subtitle: "What I build with every day",
        skills: [
            { name: "React JS", icon: SiReact, color: "#61DAFB" },
            { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
            { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
            { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
            { name: "CSS3", icon: SiCss, color: "#1572B6" },
        ],
    },
    {
        id: "02",
        title: "State & Styling",
        subtitle: "Managing data and making it look right",
        skills: [
            { name: "Redux Toolkit", icon: SiRedux, color: "#764ABC" },
            { name: "Styled Components", icon: SiStyledcomponents, color: "#DB7093" },
            { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
            { name: "REST APIs", icon: TbApi, color: "#e50914" },
        ],
    },
    {
        id: "03",
        title: "Tools",
        subtitle: "My everyday workflow",
        skills: [
            { name: "Vite", icon: SiVite, color: "#A855F7" },
            { name: "Git", icon: SiGit, color: "#F05032" },
            { name: "GitHub", icon: SiGithub, color: "#ffffff" },
            { name: "VS Code", icon: TbBrandVscode, color: "#007ACC" },
            { name: "npm", icon: SiNpm, color: "#CB3837" },
            { name: "Postman", icon: SiPostman, color: "#FF6C37" },
            { name: "Figma", icon: SiFigma, color: "#F24E1E" },
        ],
    },
];

const PRACTICES = [
    "Component-Based Architecture",
    "Responsive & Pixel-Perfect UI",
    "Reusable Component Design",
    "Code Reviews",
    "Low Code / No Code Development",
    "Agile Teams",
];

const Skills = () => {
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
        <section className="skills-layout" id="skills" ref={sectionRef}>
            <svg className="skills-bg-text" viewBox="0 0 740 180" aria-hidden="true">
                {BG_WORD.map((ch, i) => (
                    <text
                        key={i}
                        className="skills-bg-letter"
                        x={65 + i * 122}
                        y="140"
                        textAnchor="middle"
                        style={{ "--i": i } as React.CSSProperties}
                    >
                        {ch}
                    </text>
                ))}
            </svg>

            <div className="skills-container">
                <header className="skills-header reveal">
                    <span className="skills-eyebrow">
                        <span className="eyebrow-line" /> My toolkit <span className="eyebrow-line" />
                    </span>
                    <h2 className="skills-title">
                        My <span>Skills</span>
                    </h2>
                </header>

                {GROUPS.map((g) => (
                    <div className="skill-group reveal" key={g.id}>
                        <div className="group-head">
                            <span className="group-index">{g.id}</span>
                            <div>
                                <h3 className="group-title">{g.title}</h3>
                                <p className="group-subtitle">{g.subtitle}</p>
                            </div>
                            <span className="group-line" />
                        </div>

                        <ul className="skill-grid">
                            {g.skills.map((s, i) => {
                                const Icon = s.icon;
                                return (
                                    <li
                                        key={s.name}
                                        className="skill-tile"
                                        style={
                                            {
                                                "--brand": s.color,
                                                "--d": `${i * 0.07}s`,
                                            } as React.CSSProperties
                                        }
                                    >
                                        <span className="skill-icon">
                                            <Icon aria-hidden="true" />
                                        </span>
                                        <span className="skill-name">{s.name}</span>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>
                ))}

                <div className="skill-group reveal">
                    <div className="group-head">
                        <span className="group-index">04</span>
                        <div>
                            <h3 className="group-title">Practices</h3>
                            <p className="group-subtitle">How I like to work</p>
                        </div>
                        <span className="group-line" />
                    </div>
                    <div className="practice-row">
                        {PRACTICES.map((p) => (
                            <span className="practice-chip" key={p}>
                                {p}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
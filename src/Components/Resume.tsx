import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import "../Styles/Resume.css";
import resumePreview from "../assets/resume-preview.png";

const RESUME_PDF = "/V_Shashank_Resume.pdf";
const DOWNLOAD_NAME = "V_Shashank_Resume.pdf";

const BG_WORD = "RESUME".split("");

const HIGHLIGHTS = [
    { label: "Role", value: "Junior Frontend Developer" },
    { label: "Experience", value: "2+ Years · React JS" },
    { label: "Education", value: "B.Tech · 2023" },
    { label: "Location", value: "Bangalore, India" },
];

const Resume = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [isOpen, setIsOpen] = useState(false);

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

    useEffect(() => {
        if (!isOpen) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
        document.addEventListener("keydown", onKey);
        document.body.style.overflow = "hidden";
        return () => {
            document.removeEventListener("keydown", onKey);
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    return (
        <section className="resume-layout" id="resume" ref={sectionRef}>
            <svg className="resume-bg-text" viewBox="0 0 740 180" aria-hidden="true">
                {BG_WORD.map((ch, i) => (
                    <text
                        key={i}
                        className="resume-bg-letter"
                        x={65 + i * 122}
                        y="140"
                        textAnchor="middle"
                        style={{ "--i": i } as React.CSSProperties}
                    >
                        {ch}
                    </text>
                ))}
            </svg>

            <div className="resume-container">
                <header className="resume-header reveal">
                    <span className="resume-eyebrow">
                        <span className="eyebrow-line" /> Take a closer look <span className="eyebrow-line" />
                    </span>
                    <h2 className="resume-title">
                        My <span>Resume</span>
                    </h2>
                </header>

                <div className="resume-content">
                    <div className="resume-info reveal">
                        <p className="resume-lead">
                            Everything about my work, skills and experience — on <span className="accent">one page</span>.
                        </p>
                        <p className="resume-sub">
                            Preview it right here, open the full view, or download a PDF copy to keep.
                        </p>

                        <ul className="resume-highlights">
                            {HIGHLIGHTS.map((h) => (
                                <li key={h.label}>
                                    <span className="hl-label">{h.label}</span>
                                    <span className="hl-value">{h.value}</span>
                                </li>
                            ))}
                        </ul>

                        <div className="resume-actions">
                            <a className="btn btn-primary" href={RESUME_PDF} download={DOWNLOAD_NAME}>
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M12 3v12m0 0-5-5m5 5 5-5M4 19h16" />
                                </svg>
                                Download Resume
                            </a>
                            <button className="btn btn-outline" type="button" onClick={() => setIsOpen(true)}>
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z" />
                                    <circle cx="12" cy="12" r="3" />
                                </svg>
                                View Full
                            </button>
                        </div>
                    </div>

                    <div className="resume-preview reveal">
                        <button
                            type="button"
                            className="paper"
                            onClick={() => setIsOpen(true)}
                            aria-label="Open full resume"
                        >
                            <div className="paper-bar">
                                <span className="dot" />
                                <span className="dot" />
                                <span className="dot" />
                                <span className="paper-name">V_Shashank_Resume.pdf</span>
                            </div>
                            <div className="paper-page">
                                <img src={resumePreview} alt="V Shashank resume preview" loading="lazy" />
                                <span className="paper-hover">Click to expand</span>
                            </div>
                        </button>
                    </div>
                </div>
            </div>

            {isOpen &&
                createPortal(
                <div
                    className="resume-modal"
                    data-lenis-prevent
                    role="dialog"
                    aria-modal="true"
                    aria-label="Resume full view"
                    onClick={() => setIsOpen(false)}
                >
                    <div className="modal-toolbar" onClick={(e) => e.stopPropagation()}>
                        <a className="btn btn-primary btn-sm" href={RESUME_PDF} download={DOWNLOAD_NAME}>
                            Download
                        </a>
                        <button
                            className="modal-close"
                            type="button"
                            onClick={() => setIsOpen(false)}
                            aria-label="Close"
                        >
                            ✕
                        </button>
                    </div>
                    <div className="modal-page" onClick={(e) => e.stopPropagation()}>
                        <img src={resumePreview} alt="V Shashank resume" />
                    </div>
                </div>,
                document.body
            )}
        </section>
    );
};

export default Resume;
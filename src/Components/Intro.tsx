import { useEffect, useRef } from "react";
import type React from "react";
import "../Styles/Intro.css";

interface IntroProps {
    name: string;
    tagline: string;
    subline: string;
    onActiveChange?: (active: boolean) => void;
}

const Intro = ({ name, tagline, subline, onActiveChange }: IntroProps) => {
    const sectionRef = useRef<HTMLElement>(null);
    const letters = name.toUpperCase().split("");

    const onActiveRef = useRef(onActiveChange);
    onActiveRef.current = onActiveChange;

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        let frame = 0;
        let lastActive: boolean | null = null;

        const update = () => {
            frame = 0;
            const h = section.offsetHeight || window.innerHeight;
            const p = Math.min(Math.max(window.scrollY / (h * 0.8), 0), 1);
            section.style.setProperty("--p", p.toFixed(3));

            const active = p < 0.6;
            if (active !== lastActive) {
                lastActive = active;
                onActiveRef.current?.(active);
            }
        };
        const onScroll = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        update();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            cancelAnimationFrame(frame);
            onActiveRef.current?.(false);
        };
    }, []);

    const scrollToNext = () => {
        sectionRef.current?.nextElementSibling?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section ref={sectionRef} className="intro" aria-label={`${name} intro`}>
            <div className="intro-content">
                <h1 className="intro-logo" aria-label={name}>
                    {letters.map((ch, i) => (
                        <span
                            key={i}
                            className="intro-letter"
                            aria-hidden="true"
                            style={{ "--i": i } as React.CSSProperties}
                        >
                            {ch}
                        </span>
                    ))}
                </h1>

                <div className="intro-tagline">
                    <span className="intro-line" />
                    <span className="intro-tag-text">{tagline}</span>
                    <span className="intro-line" />
                </div>
                <p className="intro-subline">{subline}</p>
            </div>

            <button type="button" className="intro-scroll" onClick={scrollToNext}>
                <span>Scroll</span>
                <span className="intro-chevron" aria-hidden="true" />
            </button>
        </section>
    );
};

export default Intro;
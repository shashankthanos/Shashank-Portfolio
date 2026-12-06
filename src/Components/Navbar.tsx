import { useEffect, useState } from "react";
import type React from "react";
import "../Styles/Navbar.css";

interface NavbarProps {
    hidden?: boolean;
}

const NAV_ITEMS = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "resume", label: "Resume" },
    { id: "projects", label: "Projects" },
    { id: "skills", label: "Skills" },
    { id: "contact", label: "Contact" },
];

const Navbar = ({ hidden = false }: NavbarProps) => {
    const [active, setActive] = useState("home");
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        let frame = 0;

        const update = () => {
            frame = 0;
            setScrolled(window.scrollY > 20);

            const line = window.innerHeight * 0.35;
            let current = NAV_ITEMS[0].id;

            for (const item of NAV_ITEMS) {
                const el = document.getElementById(item.id);
                if (el && el.getBoundingClientRect().top <= line) current = item.id;
            }

            const atBottom =
                window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
            if (atBottom) current = NAV_ITEMS[NAV_ITEMS.length - 1].id;

            setActive((prev) => {
                if (prev !== current) {
                    window.history.replaceState(null, "", current === "home" ? "/" : `/#${current}`);
                }
                return current;
            });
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
        };
    }, []);

    useEffect(() => {
        if (!menuOpen) return;
        const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
        document.addEventListener("keydown", onKey);
        return () => document.removeEventListener("keydown", onKey);
    }, [menuOpen]);

    const goTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        setMenuOpen(false);
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    };

    const goTop = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        setMenuOpen(false);
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <header
            className={`navbar ${hidden ? "navbar--hidden" : ""} ${scrolled ? "navbar--scrolled" : ""}`}
            aria-hidden={hidden}
        >
            <div className="navbar-inner">
                <a href="/" className="navbar-logo" onClick={goTop} tabIndex={hidden ? -1 : 0}>
                    Shashank<span>.</span>
                </a>

                <button
                    type="button"
                    className={`navbar-toggle ${menuOpen ? "is-open" : ""}`}
                    onClick={() => setMenuOpen((o) => !o)}
                    aria-label={menuOpen ? "Close menu" : "Open menu"}
                    aria-expanded={menuOpen}
                    tabIndex={hidden ? -1 : 0}
                >
                    <span />
                    <span />
                    <span />
                </button>

                <nav className={`navbar-links ${menuOpen ? "is-open" : ""}`} aria-label="Main">
                    {NAV_ITEMS.map((item) => (
                        <a
                            key={item.id}
                            href={`#${item.id}`}
                            className={`navbar-link ${active === item.id ? "active" : ""}`}
                            aria-current={active === item.id ? "true" : undefined}
                            onClick={(e) => goTo(e, item.id)}
                            tabIndex={hidden ? -1 : 0}
                        >
                            {item.label}
                        </a>
                    ))}
                </nav>
            </div>
        </header>
    );
};

export default Navbar;
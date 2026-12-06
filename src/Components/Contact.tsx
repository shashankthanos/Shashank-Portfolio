import React, { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import { SiGithub } from "react-icons/si";
import { FaLinkedinIn } from "react-icons/fa";
import { TbMail, TbCopy, TbCheck, TbArrowUp, TbSend, TbArrowUpRight } from "react-icons/tb";
import "../Styles/Contact.css";

const EMAIL = "appushashank123@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/shashank-v-160003251";
const GITHUB_URL = "https://github.com/shashankthanos";

const BG_WORD = "CONTACT".split("");

type Channel = { label: string; value: string; href: string; icon: IconType; external: boolean };

const toUrl = (url: string) => (/^https?:\/\//i.test(url) ? url : `https://${url}`);
const toLabel = (url: string) => url.replace(/^https?:\/\//i, "").replace(/^www\./i, "");

const gmailLink = (subject = "", body = "") =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(EMAIL)}` +
    `&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const mailtoLink = (subject = "", body = "") =>
    `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const CHANNELS: Channel[] = [
    { label: "Email", value: EMAIL, href: gmailLink(), icon: TbMail, external: true },
    { label: "LinkedIn", value: toLabel(LINKEDIN_URL), href: toUrl(LINKEDIN_URL), icon: FaLinkedinIn, external: true },
    { label: "GitHub", value: toLabel(GITHUB_URL), href: toUrl(GITHUB_URL), icon: SiGithub, external: true },
];

type Form = { name: string; email: string; subject: string; message: string };
const EMPTY: Form = { name: "", email: "", subject: "", message: "" };

const Contact = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [form, setForm] = useState<Form>(EMPTY);
    const [errors, setErrors] = useState<Partial<Form>>({});
    const [copied, setCopied] = useState(false);
    const [sent, setSent] = useState(false);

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

    const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm((f) => ({ ...f, [name]: value }));
        if (errors[name as keyof Form]) setErrors((er) => ({ ...er, [name]: undefined }));
    };

    const validate = (): Partial<Form> => {
        const er: Partial<Form> = {};
        if (!form.name.trim()) er.name = "Please enter your name";
        if (!form.email.trim()) er.email = "Please enter your email";
        else if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Please enter a valid email";
        if (!form.message.trim()) er.message = "Please write a message";
        return er;
    };

    const buildMessage = () => ({
        subject: form.subject.trim() || `Portfolio enquiry from ${form.name.trim()}`,
        body: `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`,
    });

    const onSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const er = validate();
        setErrors(er);
        if (Object.keys(er).length) return;

        const { subject, body } = buildMessage();
        window.open(gmailLink(subject, body), "_blank", "noopener,noreferrer");

        setSent(true);
        setForm(EMPTY);
        setTimeout(() => setSent(false), 6000);
    };

    const sendWithMailApp = () => {
        const er = validate();
        setErrors(er);
        if (Object.keys(er).length) return;

        const { subject, body } = buildMessage();
        window.location.href = mailtoLink(subject, body);

        setSent(true);
        setForm(EMPTY);
        setTimeout(() => setSent(false), 6000);
    };

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch {
            /* clipboard blocked — ignore */
        }
    };

    const backToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

    return (
        <>
            <section className="contact-layout" id="contact" ref={sectionRef}>
                <svg className="contact-bg-text" viewBox="0 0 860 180" aria-hidden="true">
                    {BG_WORD.map((ch, i) => (
                        <text
                            key={i}
                            className="contact-bg-letter"
                            x={62 + i * 122}
                            y="140"
                            textAnchor="middle"
                            style={{ "--i": i } as React.CSSProperties}
                        >
                            {ch}
                        </text>
                    ))}
                </svg>

                <div className="contact-container">
                    <header className="contact-header reveal">
                        <span className="contact-eyebrow">
                            <span className="eyebrow-line" /> Get in touch <span className="eyebrow-line" />
                        </span>
                        <h2 className="contact-title">
                            Let's <span>Talk</span>
                        </h2>
                    </header>

                    <div className="contact-grid">
                        <div className="contact-info reveal">
                            <span className="status-badge">
                                <span className="status-dot" /> Open to opportunities
                            </span>

                            <p className="contact-lead">
                                Have a role, a project or just want to say hi? <span className="accent">My inbox is open.</span>
                            </p>
                            <p className="contact-sub">
                                I'm a React & TypeScript developer who enjoys turning ideas into clean, responsive
                                interfaces. Drop me a message and I'll get back to you as soon as I can.
                            </p>

                            <ul className="channel-list">
                                {CHANNELS.map((c) => {
                                    const Icon = c.icon;
                                    return (
                                        <li key={c.label} className="channel">
                                            <a
                                                className="channel-link"
                                                href={c.href}
                                                {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                                            >
                                                <span className="channel-icon">
                                                    <Icon aria-hidden="true" />
                                                </span>
                                                <span className="channel-text">
                                                    <span className="channel-label">{c.label}</span>
                                                    <span className="channel-value">{c.value}</span>
                                                </span>
                                                <TbArrowUpRight className="channel-arrow" aria-hidden="true" />
                                            </a>
                                            {c.label === "Email" && (
                                                <button
                                                    type="button"
                                                    className={`copy-btn ${copied ? "is-copied" : ""}`}
                                                    onClick={copyEmail}
                                                    aria-label="Copy email address"
                                                    title={copied ? "Copied!" : "Copy email"}
                                                >
                                                    {copied ? <TbCheck /> : <TbCopy />}
                                                </button>
                                            )}
                                        </li>
                                    );
                                })}
                            </ul>
                        </div>

                        <form className="contact-form reveal" onSubmit={onSubmit} noValidate>
                            <h3 className="form-title">
                                <span className="form-index">✦</span> Send a message
                            </h3>

                            <div className="form-row">
                                <div className={`field ${errors.name ? "has-error" : ""}`}>
                                    <label htmlFor="c-name">Name</label>
                                    <input id="c-name" name="name" type="text" placeholder="Your name"
                                        value={form.name} onChange={onChange} autoComplete="name" />
                                    {errors.name && <span className="field-error">{errors.name}</span>}
                                </div>
                                <div className={`field ${errors.email ? "has-error" : ""}`}>
                                    <label htmlFor="c-email">Email</label>
                                    <input id="c-email" name="email" type="email" placeholder="you@example.com"
                                        value={form.email} onChange={onChange} autoComplete="email" />
                                    {errors.email && <span className="field-error">{errors.email}</span>}
                                </div>
                            </div>

                            <div className="field">
                                <label htmlFor="c-subject">
                                    Subject <span className="optional">(optional)</span>
                                </label>
                                <input id="c-subject" name="subject" type="text" placeholder="What's this about?"
                                    value={form.subject} onChange={onChange} />
                            </div>

                            <div className={`field ${errors.message ? "has-error" : ""}`}>
                                <label htmlFor="c-message">Message</label>
                                <textarea id="c-message" name="message" rows={5} placeholder="Tell me a little about it..."
                                    value={form.message} onChange={onChange} />
                                {errors.message && <span className="field-error">{errors.message}</span>}
                            </div>

                            <button type="submit" className="btn-send">
                                Send Message <TbSend aria-hidden="true" />
                            </button>

                            <p className={`form-note ${sent ? "is-sent" : ""}`} role="status">
                                {sent ? (
                                    "Your message is ready — just hit send."
                                ) : (
                                    <>
                                        Opens Gmail with your message filled in.{" "}
                                        <button type="button" className="mail-app-link" onClick={sendWithMailApp}>
                                            Use your mail app instead
                                        </button>
                                    </>
                                )}
                            </p>
                        </form>
                    </div>
                </div>
            </section>

            <footer className="site-footer">
                <div className="footer-inner">
                    <div className="footer-brand">
                        <span className="footer-name">
                            Shashank<span>.</span>
                        </span>
                        <span className="footer-tag">React.js Developer · Building interfaces worth watching</span>
                    </div>


                    <div className="footer-social">
                        {CHANNELS.map((c) => {
                            const Icon = c.icon;
                            return (
                                <a key={c.label} href={c.href} aria-label={c.label}
                                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                                    <Icon aria-hidden="true" />
                                </a>
                            );
                        })}
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>© {new Date().getFullYear()} V Shashank. All rights reserved.</span>
                    <button type="button" className="back-top" onClick={backToTop} aria-label="Back to top">
                        <TbArrowUp aria-hidden="true" />
                    </button>
                </div>
            </footer>
        </>
    );
};

export default Contact;
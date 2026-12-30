import { useEffect, useRef, useState, useCallback } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiGithub,
  FiExternalLink,
  FiLock,
  FiArrowRight,
  FiArrowLeft,
  FiX,
} from "react-icons/fi";
import "./styles/Work.css";

gsap.registerPlugin(ScrollTrigger);

interface ProjectLink {
  type: string;
  url: string;
  icon: React.ReactNode;
  disabled: boolean;
  action?: "case-study";
}

interface CaseStudy {
  role: string;
  timeline: string;
  overview: string;
  highlights: string[];
  metrics: { value: string; label: string }[];
}

interface Project {
  number: string;
  year: string;
  badge: string;
  category: string;
  title: string;
  description: string;
  tech: string[];
  image: string;
  links: ProjectLink[];
  caseStudy?: CaseStudy;
}

const projects: Project[] = [
  {
    number: "01",
    year: "2025",
    badge: "Company Project",
    category: "GRC Platform",
    title: "LawDocs Comply",
    description:
      "Enterprise Governance, Risk & Compliance (GRC) platform supporting regulatory compliance, litigation management, and corporate governance workflows. Built reusable React.js components and dynamic dashboards (reducing redundant UI code by ~30%), integrated REST APIs, and contributed to AI-assisted document review workflows.",
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JavaScript", "REST APIs", "Git"],
    image: "/images/lawdocs.png",
    links: [
      { type: "Case Study", url: "#lawdocs-case-study", icon: <FiExternalLink />, disabled: false, action: "case-study" },
      { type: "Confidential", url: "#", icon: <FiLock />, disabled: true },
    ],
    caseStudy: {
      role: "Full Stack Developer Intern · LawDocs",
      timeline: "Dec 2025 – Jul 2026",
      overview:
        "An enterprise Governance, Risk & Compliance (GRC) platform helping organizations manage regulatory compliance, corporate governance, meetings, and litigation workflows with structured data entry and AI-assisted document review.",
      highlights: [
        "Engineered responsive React.js interfaces and reusable UI components across multiple enterprise modules.",
        "Built 5+ dynamic forms and 3 interactive dashboards for compliance, meetings, and litigation workflows.",
        "Developed and maintained backend features and REST API endpoints using Node.js, Express.js, and MongoDB.",
        "Integrated REST APIs across frontend and backend layers for seamless data flow between modules.",
        "Contributed to AI-assisted document review and compliance analysis workflows.",
        "Collaborated with product, QA, and design teams across multiple sprints to ship production features.",
      ],
      metrics: [
        { value: "~25%", label: "Faster frontend delivery for new modules" },
        { value: "~30%", label: "Less redundant UI code" },
        { value: "5+", label: "Dynamic enterprise forms" },
        { value: "3", label: "Interactive dashboards" },
        { value: "~20%", label: "Less manual compliance-review time" },
      ],
    },
  },
  {
    number: "02",
    year: "2025",
    badge: "Personal Project",
    category: "Portfolio Website",
    title: "Personal Portfolio",
    description:
      "A 3D animated portfolio with GSAP scroll-triggered animations, a Three.js character, and a custom design system built from scratch using React and Vite.",
    tech: ["React.js", "GSAP", "Three.js", "TypeScript"],
    image: "/images/portfolio.png",
    links: [
      { type: "Live Demo", url: "https://3d-portfolio-coral-one.vercel.app/", icon: <FiExternalLink />, disabled: false },
      { type: "GitHub", url: "https://github.com/khushijangid2004", icon: <FiGithub />, disabled: false },
    ],
  },
  {
    number: "03",
    year: "2026",
    badge: "Personal Project",
    category: "Weather Analytics",
    title: "SkyCast Weather Dashboard",
    description:
      "A modern weather analytics dashboard delivering real-time forecasts, historical insights, air quality monitoring, and interactive data visualization. Built using React, Tailwind CSS, Recharts, Axios, and Open-Meteo APIs.",
    tech: ["React.js", "Tailwind CSS", "Axios", "Recharts", "Open-Meteo API"],
    image: "/images/weather.png",
    links: [
      { type: "Live Demo", url: "https://weather-dashboard-4kmj-rltn9isfn-khushijangid2004s-projects.vercel.app", icon: <FiExternalLink />, disabled: false },
      { type: "Repo Soon", url: "#", icon: <FiGithub />, disabled: true },
    ],
  },
];

const STACK_OFFSETS = [
  { y: -32, scale: 0.88, opacity: 0.45, z: 1 }, // back card
  { y: -16, scale: 0.94, opacity: 0.7,  z: 2 }, // middle card
  { y: 0,   scale: 1,    opacity: 1,    z: 3 }, // front card (active)
];

const Work = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [caseStudyProject, setCaseStudyProject] = useState<Project | null>(null);

  /* ── Scroll entrance ── */
  useEffect(() => {
    if (!sectionRef.current) return;
    const section = sectionRef.current;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        section.querySelector(".work-left-text"),
        { opacity: 0, x: -70 },
        {
          opacity: 1, x: 0,
          duration: 1.2,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
          },
        }
      );

      gsap.fromTo(
        section.querySelector(".work-nav"),
        { opacity: 0, x: 40 },
        {
          opacity: 1, x: 0,
          duration: 1.0,
          ease: "power3.out",
          delay: 0.1,
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
          },
        }
      );

      gsap.fromTo(
        section.querySelector(".work-deck-wrapper"),
        { opacity: 0, y: 80 },
        {
          opacity: 1, y: 0,
          duration: 1.3,
          ease: "power3.out",
          delay: 0.15,
          scrollTrigger: {
            trigger: section,
            start: "top 75%",
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  /* ── Close modal on Escape & prevent background scroll ── */
  useEffect(() => {
    if (!caseStudyProject) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setCaseStudyProject(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [caseStudyProject]);

  /* ── Visual stack order for a given active index ── */
  const getSlot = useCallback(
    (projectIdx: number) => {
      const total = projects.length;
      const diff = (projectIdx - activeIndex + total) % total;
      return STACK_OFFSETS.length - 1 - (diff % STACK_OFFSETS.length);
    },
    [activeIndex]
  );

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  }, []);

  const handleDeckKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowRight") handleNext();
    if (e.key === "ArrowLeft") handlePrev();
  };

  return (
    <div className="work-section" id="work" ref={sectionRef}>
      <div className="work-inner section-container">

        {/* ── Top header: label + heading + nav ── */}
        <div className="work-left">
          <div className="work-left-text">
            <span className="work-label">PROJECTS</span>
            <h2 className="work-heading">
              Code That Solves <span className="work-heading-accent">Real Problems.</span>
            </h2>
            <p className="work-sub">
              A selection of production-grade and personal projects built with
              modern full-stack web technologies.
            </p>
          </div>

          {/* Navigation — Prev / Next + counter */}
          <div className="work-nav" aria-label="Project navigation">
            <button
              type="button"
              className="work-nav-btn"
              onClick={handlePrev}
              aria-label="Previous project"
            >
              <FiArrowLeft />
            </button>
            <span className="work-nav-count" aria-live="polite">
              {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
            <button
              type="button"
              className="work-nav-btn"
              onClick={handleNext}
              aria-label="Next project"
            >
              <FiArrowRight />
            </button>
          </div>
        </div>

        {/* ── Full-width stacked card deck ── */}
        <div
          className="work-deck-wrapper"
          tabIndex={0}
          onKeyDown={handleDeckKeyDown}
          aria-label="Projects carousel — use left and right arrow keys to switch projects"
        >
          {projects.map((project, idx) => {
            const slot = getSlot(idx);
            const offset = STACK_OFFSETS[slot];
            const isFront = slot === STACK_OFFSETS.length - 1;

            return (
              <div
                key={project.number}
                className={`stack-card ${isFront ? "stack-card--front" : ""}`}
                data-idx={idx}
                data-slot={slot}
                style={{
                  transform: `translateY(${offset.y}px) scale(${offset.scale})`,
                  opacity: offset.opacity,
                  zIndex: offset.z,
                }}
                onClick={isFront ? undefined : () => setActiveIndex(idx)}
              >
                <div className="stack-card-body">
                  {/* Left info */}
                  <div className="stack-info">
                    <div className="stack-meta">
                      <span className="stack-number">{project.number}</span>
                      <div className="stack-tags">
                        <span className="stack-tag">{project.year}</span>
                        <span className="stack-tag">{project.badge}</span>
                        <span className="stack-tag">{project.category}</span>
                      </div>
                    </div>

                    <h3 className="stack-title">{project.title}</h3>
                    <p className="stack-desc">{project.description}</p>

                    <div className="stack-tech">
                      {project.tech.map((t) => (
                        <span key={t} className="tech-pill">{t}</span>
                      ))}
                    </div>

                    <div className="stack-links">
                      {project.links.map((link) => {
                        if (link.action === "case-study" && project.caseStudy) {
                          return (
                            <button
                              key={link.type}
                              type="button"
                              className="stack-btn stack-btn--primary"
                              onClick={() => setCaseStudyProject(project)}
                            >
                              {link.icon}
                              {link.type} <FiArrowRight className="btn-arrow" />
                            </button>
                          );
                        }

                        return (
                          <a
                            key={link.type}
                            href={link.url}
                            className={`stack-btn ${link.disabled ? "btn-disabled" : ""}`}
                            target={link.disabled ? undefined : "_blank"}
                            rel={link.disabled ? undefined : "noreferrer"}
                            aria-disabled={link.disabled}
                            onClick={(e) => link.disabled && e.preventDefault()}
                          >
                            {link.icon}
                            {link.type} {!link.disabled && <FiArrowRight className="btn-arrow" />}
                          </a>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right image */}
                  <div className="stack-image">
                    {project.image && (
                      <img src={project.image} alt={project.title} loading="lazy" />
                    )}
                    <div className="stack-image-overlay" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ── Dot Indicators ── */}
        <div className="work-dots" role="tablist" aria-label="Select a project">
          {projects.map((project, idx) => (
            <button
              key={project.number}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Show project ${project.number}: ${project.title}`}
              className={`work-dot ${idx === activeIndex ? "work-dot--active" : ""}`}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>

      </div>

      {/* ── Case Study Modal ── */}
      {caseStudyProject && caseStudyProject.caseStudy && (
        <div
          className="case-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-modal-title"
          onClick={() => setCaseStudyProject(null)}
        >
          <div className="case-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="case-modal-close"
              onClick={() => setCaseStudyProject(null)}
              aria-label="Close case study"
            >
              <FiX />
            </button>

            <span className="work-label">CASE STUDY</span>
            <h3 className="case-modal-title" id="case-modal-title">
              {caseStudyProject.title}
            </h3>
            <p className="case-modal-meta">
              {caseStudyProject.caseStudy.role} · {caseStudyProject.caseStudy.timeline}
            </p>
            <p className="case-modal-overview">{caseStudyProject.caseStudy.overview}</p>

            {/* Impact metrics */}
            <div className="case-modal-metrics">
              {caseStudyProject.caseStudy.metrics.map((m) => (
                <div key={m.label} className="case-metric">
                  <span className="case-metric-value">{m.value}</span>
                  <span className="case-metric-label">{m.label}</span>
                </div>
              ))}
            </div>

            <h4 className="case-modal-subtitle">Key Contributions</h4>
            <ul className="case-modal-list">
              {caseStudyProject.caseStudy.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h4 className="case-modal-subtitle">Tech Stack</h4>
            <div className="stack-tech">
              {caseStudyProject.tech.map((t) => (
                <span key={t} className="tech-pill">{t}</span>
              ))}
            </div>

            <p className="case-modal-note">
              <FiLock aria-hidden="true" /> Source code and live deployment are private under company confidentiality.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Work;

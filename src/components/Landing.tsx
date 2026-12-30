import { PropsWithChildren, useEffect, useState } from "react";
import { FiGithub, FiLinkedin, FiFileText, FiArrowDown, FiEye } from "react-icons/fi";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { smoother } from "./Navbar";
import "./styles/Landing.css";

gsap.registerPlugin(ScrollTrigger);

const ROLES = [
  "Full Stack Developer (MERN)",
  "Software Engineer",
  "React.js Developer",
  "Node.js Developer",
  "Building Scalable Web Apps"
];

const TypewriterText = ({ texts, typingSpeed = 80, deletingSpeed = 40, pauseDelay = 1500 }: { texts: string[], typingSpeed?: number, deletingSpeed?: number, pauseDelay?: number }) => {
  const [currentText, setCurrentText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (texts.length === 0) return;

    let timer: ReturnType<typeof setTimeout>;
    const fullText = texts[currentIndex];

    if (isDeleting) {
      timer = setTimeout(() => {
        setCurrentText((prev) => prev.substring(0, prev.length - 1));
        if (currentText.length <= 1) {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % texts.length);
        }
      }, deletingSpeed);
    } else if (currentText.length === fullText.length) {
      // Pause at end of word before deleting; cleaned up properly on unmount/update.
      timer = setTimeout(() => setIsDeleting(true), pauseDelay);
    } else {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length + 1));
      }, typingSpeed);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentIndex, texts, typingSpeed, deletingSpeed, pauseDelay]);

  return (
    <>
      {currentText}
      <span className="cursor-blink" aria-hidden="true">|</span>
    </>
  );
};

const Landing = ({ children }: PropsWithChildren) => {
  useEffect(() => {
    let ctx: gsap.Context;
    // Wait for a brief moment to ensure ScrollSmoother in Navbar is fully initialized first
    const timer = setTimeout(() => {
      ctx = gsap.context(() => {
        // --- ENTRANCE ANIMATION ---
        const entranceTl = gsap.timeline({ defaults: { ease: "power3.out" } });
        
        entranceTl.from(".landing-bg-text", { 
          opacity: 0, 
          scale: 0.95, 
          duration: 1.5 
        });
        
        entranceTl.from(".greeting, .name, .role, .bio, .availability", { 
          opacity: 0, 
          y: 40, 
          duration: 1, 
          stagger: 0.15 
        }, "-=1.2");
        
        entranceTl.from(".hero-ctas > *", { 
          opacity: 0, 
          y: 20, 
          duration: 0.8, 
          stagger: 0.1 
        }, "-=0.6");
        
        entranceTl.from(".stat-block", { 
          opacity: 0, 
          x: 40, 
          duration: 1, 
          stagger: 0.15 
        }, "-=1.0");

        entranceTl.from(".scroll-indicator", {
          opacity: 0,
          y: 12,
          duration: 0.7
        }, "-=0.5");

        // --- SCROLL ANIMATION ---
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: "#landingDiv",
            start: "top top",
            end: "bottom 30%",
            scrub: true,
          }
        });

        tl.to(".landing-content", {
          opacity: 0,
          y: -120,
          ease: "none"
        }, 0);

        tl.to(".landing-bg-text", {
          opacity: 0,
          y: -60,
          ease: "none"
        }, 0);

        tl.to(".scroll-indicator", {
          opacity: 0,
          ease: "none"
        }, 0);
      });
    }, 200);

    return () => {
      clearTimeout(timer);
      if (ctx) ctx.revert();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      if (smoother) smoother.scrollTo(el, true, "top top");
      else el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <div className="landing-section" id="landingDiv" aria-label="Hero section">
        {/* Decorative watermark background text */}
        <div className="landing-bg-text" aria-hidden="true">PORTFOLIO</div>

        <div className="landing-container">
          <div className="landing-content">

            {/* ── Left: Intro ── */}
            <div className="landing-left landing-info">
              <div className="landing-intro">
                {/* Greeting */}
                <p className="greeting">Hi, I'm Khushi 👋</p>

                {/* Name */}
                <h1 className="name">
                  KHUSHI<br />JANGID
                </h1>
              </div>

              {/* Role */}
              <h2 className="role landing-info-h2"><TypewriterText texts={ROLES} /></h2>

              {/* Bio — resume-sourced, no invented content */}
              <p className="bio landing-h2-info">
                Building scalable web applications using{" "}
                <span className="bio-highlight">React.js</span>,{" "}
                <span className="bio-highlight">Node.js</span>,{" "}
                <span className="bio-highlight">Express.js</span>,{" "}
                <span className="bio-highlight">MongoDB</span> and{" "}
                <span className="bio-highlight">REST APIs</span>.
                <br />
                Experienced in Enterprise GRC, dynamic dashboards, and AI-assisted workflows.
                <br />
                <em>Open to Full-Time Software Engineering Opportunities.</em>
              </p>

              {/* Availability indicator */}
              <div className="availability" aria-label="Currently open to full-time roles in Jaipur or remote">
                <span className="dot" aria-hidden="true"></span>
                Open to Full-Time Roles · Jaipur / Remote
              </div>

              {/* ── CTA Buttons ── */}
              <div className="hero-ctas" role="group" aria-label="Call to action buttons">
                <button
                  className="cta-primary"
                  onClick={() => scrollToSection("work")}
                  aria-label="View my projects"
                >
                  View Projects <FiArrowDown />
                </button>

                <a
                  href="/models/Khushi_Jangid_Resume.pdf"
                  download="Khushi_Jangid_Resume.pdf"
                  className="cta-secondary"
                  aria-label="Download Khushi Jangid's Resume"
                >
                  <FiFileText /> Resume
                </a>

                <a
                  href="/models/Khushi_Jangid_Resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="cta-icon"
                  aria-label="Preview Resume in new tab"
                  title="Preview Resume"
                >
                  <FiEye />
                </a>

                <a
                  href="https://github.com/khushijangid2004"
                  target="_blank"
                  rel="noreferrer"
                  className="cta-icon"
                  aria-label="GitHub profile"
                  title="GitHub"
                >
                  <FiGithub />
                </a>

                <a
                  href="https://www.linkedin.com/in/khushi-jangid-6682b6307/"
                  target="_blank"
                  rel="noreferrer"
                  className="cta-icon"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                >
                  <FiLinkedin />
                </a>
              </div>
            </div>

            {/* ── Center: Character/Profile image from Scene.tsx ── */}
            {children}

            {/* ── Right: Stats (resume-sourced) ── */}
            <div className="landing-right">
              <div className="stat-block">
                <span className="stat-num">8+</span>
                <span className="stat-text">MONTHS<br />EXPERIENCE</span>
              </div>
              <div className="stat-block">
                <span className="stat-num">3</span>
                <span className="stat-text">FEATURED<br />PROJECTS</span>
              </div>
              <div className="stat-block">
                <span className="stat-num">25%</span>
                <span className="stat-text">FASTER UI<br />DELIVERY</span>
              </div>
            </div>

          </div>
        </div>

        {/* Scroll hint */}
        <button
          type="button"
          className="scroll-indicator"
          onClick={() => scrollToSection("about")}
          aria-label="Scroll to About section"
        >
          <span className="scroll-indicator-text">Scroll</span>
          <FiArrowDown className="scroll-indicator-icon" />
        </button>
      </div>
    </>
  );
};

export default Landing;

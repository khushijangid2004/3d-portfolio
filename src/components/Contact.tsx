import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MdEmail, MdLocationOn } from "react-icons/md";
import { FiLinkedin, FiGithub, FiCopy, FiCheck } from "react-icons/fi";
import "./styles/Contact.css";

gsap.registerPlugin(ScrollTrigger);

const EMAIL = "khushijangid1902@gmail.com";

const Contact = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!sectionRef.current) return;
    const section = sectionRef.current;

    const ctx = gsap.context(() => {
      // Left side: title + desc + button slide from left
      gsap.fromTo(
        section.querySelectorAll(".contact-title, .contact-desc, .freelance-btn"),
        { opacity: 0, x: -60 },
        {
          opacity: 1, x: 0,
          stagger: 0.14,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 80%" },
        }
      );

      // Right side: contact items slide from right with stagger
      gsap.fromTo(
        section.querySelectorAll(".contact-item"),
        { opacity: 0, x: 60 },
        {
          opacity: 1, x: 0,
          stagger: 0.12,
          duration: 1.0,
          ease: "power3.out",
          scrollTrigger: { trigger: section, start: "top 78%" },
        }
      );
    }, section);

    return () => {
      ctx.revert();
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: prompt manual copy if Clipboard API is unavailable.
      window.prompt("Copy email address:", EMAIL);
    }
  };

  return (
    <div className="contact-section section-container" id="contact" ref={sectionRef}>
      <div className="contact-grid">
        <div className="contact-left">
          <h2 className="contact-title">
            INTERESTED IN WORKING<br />
            TOGETHER? <span className="red-star">✦</span>
          </h2>
          <p className="contact-desc">
            I'm currently open to Full-Time Software Engineering opportunities.
          </p>
          <a href={`mailto:${EMAIL}`} className="freelance-btn">SEND A MESSAGE &rarr;</a>
        </div>
        
        <div className="contact-right">
          <div className="contact-item contact-item--email">
            <div className="contact-icon">
              <MdEmail />
            </div>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            <button
              type="button"
              className={`copy-email-btn ${copied ? "copy-email-btn--copied" : ""}`}
              onClick={handleCopyEmail}
              aria-label={copied ? "Email copied" : "Copy email address"}
              title={copied ? "Copied!" : "Copy email"}
            >
              {copied ? <FiCheck /> : <FiCopy />}
              <span>{copied ? "Copied!" : "Copy"}</span>
            </button>
          </div>
          

          <div className="contact-item">
            <div className="contact-icon">
              <FiGithub />
            </div>
            <a href="https://github.com/khushijangid2004" target="_blank" rel="noreferrer">github.com/khushijangid2004</a>
          </div>

          <div className="contact-item">
            <div className="contact-icon">
              <FiLinkedin />
            </div>
            <a href="https://www.linkedin.com/in/khushi-jangid-6682b6307/" target="_blank" rel="noreferrer">linkedin.com/in/khushi-jangid-6682b6307</a>
          </div>
          
          <div className="contact-item">
            <div className="contact-icon">
              <MdLocationOn />
            </div>
            <span>Jaipur, India</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

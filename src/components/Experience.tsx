import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/Experience.css";

gsap.registerPlugin(ScrollTrigger);

const Experience = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const section = sectionRef.current;

    // Heading slides from left
    gsap.fromTo(
      section.querySelector(".section-title"),
      { opacity: 0, x: -60 },
      {
        opacity: 1, x: 0,
        duration: 1.1,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 80%" },
      }
    );

    // Timeline items stagger in from left
    gsap.fromTo(
      section.querySelectorAll(".timeline-item"),
      { opacity: 0, x: -50 },
      {
        opacity: 1, x: 0,
        stagger: 0.18,
        duration: 1.0,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 75%" },
      }
    );
  }, []);

  return (
    <section className="experience-section section-container" id="experience" ref={sectionRef}>
      <div className="experience-container">
        <h2 className="section-title exp-animate">EXPERIENCE</h2>

        <div className="timeline">
          {/* LawDocs Intern */}
          <div className="timeline-item exp-animate">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <div className="timeline-header">
                <h3 className="role-title">Full Stack Developer Intern</h3>
                <span className="timeline-date">Dec 2025 – Jul 2026</span>
              </div>
              <h4 className="company-name">LawDocs | Jaipur, India</h4>
              <ul className="responsibilities">
                <li>Engineered responsive React.js interfaces and reusable UI components, cutting frontend development time for new modules by roughly 25%.</li>
                <li>Built 5+ dynamic forms and 3 interactive dashboards for compliance, meetings, and litigation workflows, streamlining data entry for enterprise users.</li>
                <li>Developed and maintained backend features and REST API endpoints using Node.js, Express.js, and MongoDB, supporting core application workflows.</li>
                <li>Integrated REST APIs across frontend and backend layers, enabling seamless data flow across multiple enterprise modules.</li>
                <li>Contributed to AI-assisted document review workflows, helping reduce manual compliance-review time by an estimated 20%.</li>
                <li>Collaborated with cross-functional product, QA, and design teams across multiple sprints to translate requirements into shipped features.</li>
              </ul>
            </div>
          </div>

          {/* Regex Software Intern */}
          <div className="timeline-item exp-animate">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <div className="timeline-header">
                <h3 className="role-title">Full Stack Development Intern</h3>
                <span className="timeline-date">Jun 2025 – Aug 2025</span>
              </div>
              <h4 className="company-name">Regex Software | Jaipur, India</h4>
              <ul className="responsibilities">
                <li>Completed an intensive 45-day full-stack internship, building and shipping frontend and backend features under mentorship.</li>
                <li>Developed and enhanced web applications using frontend and backend technologies, gaining hands-on experience with the full development lifecycle.</li>
                <li>Recognized with a Certificate of Completion for consistent delivery and strong technical performance.</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;

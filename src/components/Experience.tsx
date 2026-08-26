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
                <span className="timeline-date">Dec 2025 - July 2026</span>
              </div>
              <h4 className="company-name">LawDocs</h4>
              <ul className="responsibilities">
                <li>Developed responsive React.js applications and built reusable UI components.</li>
                <li>Integrated REST APIs for seamless frontend-backend communication.</li>
                <li>Worked on Node.js, Express.js and MongoDB to enhance backend features.</li>
                <li>Built AI-assisted document review workflows to improve compliance analysis.</li>
                <li>Worked on React Native mobile applications.</li>
                <li>Implemented authentication, onboarding and KYC workflows.</li>
                <li>Worked with TypeScript and Expo to enhance application performance.</li>
                <li>Collaborated with cross-functional teams to understand business requirements.</li>
              </ul>
            </div>
          </div>

          {/* Regex Software Intern */}
          <div className="timeline-item exp-animate">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <div className="timeline-header">
                <h3 className="role-title">Full Stack Development Intern</h3>
                <span className="timeline-date">June 2025 – August 2025</span>
              </div>
              <h4 className="company-name">Regex Software | Jaipur, Rajasthan</h4>
              <ul className="responsibilities">
                <li>Completed a 45-day Full Stack Development Internship.</li>
                <li>Worked on frontend and backend web development.</li>
                <li>Gained practical experience in developing and enhancing web applications.</li>
                <li>Received a Certificate of Completion.</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Experience;

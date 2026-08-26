import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/Education.css";

gsap.registerPlugin(ScrollTrigger);

const Education = () => {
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
    <section className="education-section section-container" id="education" ref={sectionRef}>
      <div className="education-container">
        <h2 className="section-title edu-animate">EDUCATION</h2>

        <div className="timeline">
          {/* Bachelor of Technology */}
          <div className="timeline-item edu-animate">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <div className="timeline-header">
                <h3 className="role-title">Bachelor of Technology (B.Tech) — Information Technology and Engineering</h3>
                <span className="timeline-date">2022 – 2026</span>
              </div>
              <h4 className="company-name">SKIT College (Rajasthan Technical University) | Jaipur, India</h4>
            </div>
          </div>

          {/* 12th */}
          <div className="timeline-item edu-animate">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <div className="timeline-header">
                <h3 className="role-title">12th — Raj Shree Academy Sr. Sec. School</h3>
                <span className="timeline-date">2021 – 2022</span>
              </div>
              <h4 className="company-name">Jaipur, Rajasthan</h4>
              <p className="education-details">Percentage: 89%</p>
            </div>
          </div>

          {/* 10th */}
          <div className="timeline-item edu-animate">
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <div className="timeline-header">
                <h3 className="role-title">10th — Raj Shree Academy Sr. Sec. School</h3>
                <span className="timeline-date">2019 – 2020</span>
              </div>
              <h4 className="company-name">Jaipur, Rajasthan</h4>
              <p className="education-details">Percentage: 84.69%</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;

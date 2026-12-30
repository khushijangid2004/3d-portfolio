import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./styles/About.css";

gsap.registerPlugin(ScrollTrigger);

interface ParticleType {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  update: () => void;
  draw: () => void;
}

const ParticleCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const particles: ParticleType[] = [];
    const particleCount = 50; // Performance optimized limit
    const connectionDistance = 110;
    const mouse = { x: -1000, y: -1000, radius: 160 };

    class Particle implements ParticleType {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;

      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.size = Math.random() * 1.5 + 1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Mouse attraction/repulsion effect
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < mouse.radius) {
          const force = (mouse.radius - dist) / mouse.radius;
          this.x -= (dx / dist) * force * 0.5;
          this.y -= (dy / dist) * force * 0.5;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(217, 160, 22, 0.35)"; // Accent color
        ctx.fill();
      }
    }

    const init = () => {
      particles.length = 0;
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
      init();
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };

    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    const parent = canvas.parentElement;
    if (parent) {
      parent.addEventListener("mousemove", handleMouseMove);
      parent.addEventListener("mouseleave", handleMouseLeave);
    }

    window.addEventListener("resize", handleResize);
    init();

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < connectionDistance) {
            const alpha = (1 - dist / connectionDistance) * 0.12;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(217, 160, 22, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      if (parent) {
        parent.removeEventListener("mousemove", handleMouseMove);
        parent.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);

  return <canvas ref={canvasRef} className="bento-particle-canvas" />;
};

const BentoCard = ({ children, className }: { children: React.ReactNode; className?: string }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((centerY - y) / centerY) * 8; // Max tilt of 8 degrees
    const rotateY = ((x - centerX) / centerX) * 8;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
  };

  return (
    <div 
      ref={cardRef}
      className={`bento-card ${className || ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div className="bento-card-glow" />
      <div className="bento-card-inner">
        {children}
      </div>
    </div>
  );
};

const About = () => {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const section = sectionRef.current;

    // Header fade-in
    gsap.fromTo(
      section.querySelectorAll(".about-label, .about-heading"),
      { opacity: 0, y: 30 },
      {
        opacity: 1, y: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { 
          trigger: section, 
          start: "top 80%",
        },
      }
    );

    // Cards staggered entry
    gsap.fromTo(
      section.querySelectorAll(".bento-card"),
      { opacity: 0, y: 40 },
      {
        opacity: 1, y: 0,
        stagger: 0.1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".bento-grid",
          start: "top 75%",
        }
      }
    );
  }, []);

  return (
    <section
      className="about-section section-container"
      id="about"
      ref={sectionRef}
      aria-label="About Khushi Jangid"
    >
      <div className="about-glow-bg" aria-hidden="true" />
      <ParticleCanvas />

      <div className="about-inner">
        <div className="about-label">About</div>
        <h2 className="about-heading">
          Turning ideas into<br />
          <span className="about-heading-accent">scalable products.</span>
        </h2>
        
        <div className="bento-grid">
          {/* Main Biography Card */}
          <BentoCard className="bento-card-intro col-span-2">
            <div className="bento-header">
              <span className="bento-tag">PROFILE</span>
              <span className="bento-icon">👩‍💻</span>
            </div>
            <div className="bento-body">
              <h3 className="bento-title">Who I Am</h3>
              <p className="bento-desc">
                I'm <strong>Khushi Jangid</strong>, a Full Stack Developer (MERN) based in Jaipur, India, specializing in <strong>React.js, Node.js, Express.js, and MongoDB</strong>. Experienced in building dashboards, dynamic forms, workflow-based enterprise applications, REST API integrations, and AI-assisted development.
              </p>
            </div>
          </BentoCard>

          {/* Location Card */}
          <BentoCard className="bento-card-location">
            <div className="bento-header">
              <span className="bento-tag">LOCATION</span>
              <span className="bento-icon">📍</span>
            </div>
            <div className="bento-body">
              <h3 className="bento-title">Jaipur, India</h3>
              <p className="bento-desc coordinates">26.9124° N, 75.7873° E</p>
              <div className="radar-wave">
                <div className="radar-circle circle1" />
                <div className="radar-circle circle2" />
                <div className="radar-circle circle3" />
              </div>
            </div>
          </BentoCard>

          {/* Tech stack highlight */}
          <BentoCard className="bento-card-tech">
            <div className="bento-header">
              <span className="bento-tag">CORE STACK</span>
              <span className="bento-icon">🛠️</span>
            </div>
            <div className="bento-body">
              <h3 className="bento-title">MERN Stack</h3>
              <div className="bento-tech-badges">
                <span className="tech-badge">MongoDB</span>
                <span className="tech-badge">Express.js</span>
                <span className="tech-badge">React.js</span>
                <span className="tech-badge">Node.js</span>
                <span className="tech-badge">REST APIs</span>
              </div>
            </div>
          </BentoCard>

          {/* Experience highlight */}
          <BentoCard className="bento-card-exp">
            <div className="bento-header">
              <span className="bento-tag">EXPERIENCE</span>
              <span className="bento-icon">💼</span>
            </div>
            <div className="bento-body">
              <h3 className="bento-title">LawDocs</h3>
              <p className="bento-desc">
                Built 5+ dynamic forms, 3 interactive dashboards, <em>REST APIs</em>, and AI-assisted document review workflows for enterprise modules.
              </p>
            </div>
          </BentoCard>

          {/* Ambition Card */}
          <BentoCard className="bento-card-goal">
            <div className="bento-header">
              <span className="bento-tag">AMBITION</span>
              <span className="bento-icon">🎯</span>
            </div>
            <div className="bento-body">
              <h3 className="bento-title">Next Step</h3>
              <p className="bento-desc">
                Actively seeking <strong>Full-Time Software Engineering</strong> roles to solve complex architectural challenges and build impactful products.
              </p>
            </div>
          </BentoCard>
        </div>
      </div>
    </section>
  );
};

export default About;

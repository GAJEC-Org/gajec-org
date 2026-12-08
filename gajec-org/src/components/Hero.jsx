import "../assets/styles/components/Hero.css";
import Button from "./UI/Button";
import AnimatedBackground from "./UI/AnimatedBackground";
import projects from "../data/projects";
import HeroParticlePortrait from "./HeroParticlePortrait";

const Hero = () => (
  <section id="top" className="hero">
    <AnimatedBackground />

    <div className="hero__inner">
      <div className="hero__copy">
        <p className="hero__eyebrow">
          <span className="hero__eyebrow-mark" />
          GAJEC <span>/</span> Developer collective
        </p>

        <h1>
          <span>Build what</span>
          <span>moves us</span>
          <span className="hero__headline-accent">forward.</span>
        </h1>

        <p className="hero__lead">
          We turn ambitious ideas into thoughtful digital experiences, products,
          and tools — better, together.
        </p>

        <div className="hero__actions">
          <Button href="/works" icon="arrow">
            Explore our work
          </Button>
          <Button href="/members" variant="ghost">
            Meet the collective
          </Button>
        </div>

        <div className="hero__note">
          <span className="hero__note-line" />
          <span>Curiosity in. Good work out.</span>
        </div>
      </div>

      <div className="hero__visual">
        <div className="hero__visual-glow" aria-hidden="true" />
        <div className="hero__visual-ring hero__visual-ring--outer" aria-hidden="true" />
        <div className="hero__visual-ring hero__visual-ring--inner" aria-hidden="true" />
        <HeroParticlePortrait />

        <div className="hero__visual-label" aria-hidden="true">
          <span>G / 01</span>
          <span>HOLD · DRAG · RELEASE</span>
        </div>

        <div className="hero__project-card" aria-hidden="true">
          <span>SELECTED WORK</span>
          <strong>{String(projects.length).padStart(2, "0")}</strong>
          <span>{projects.length === 1 ? "PROJECT" : "PROJECTS"}</span>
        </div>

        <div className="hero__visual-footer" aria-hidden="true">
          <span className="hero__visual-footer-line" />
          DESIGN <i /> ENGINEERING <i /> COMMUNITY
        </div>
      </div>
    </div>

    <a href="/about" className="hero__scroll">
      <span>Discover GAJEC</span>
      <i />
    </a>
  </section>
);

export default Hero;

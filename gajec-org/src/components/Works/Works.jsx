import '../../assets/styles/components/Works.css';
import SectionTitle from '../UI/SectionTitle';
import ProjectCard from './ProjectCard';
import EmptyState from '../UI/EmptyState';
import projects from '../../data/projects';

const Works = () => (
  <section id="works" className="section works">
    <div className="container">
      <SectionTitle index="03" label="Selected Work" title="What We've Built" subtitle="From ideas to working products." />
      <div className="works__grid">
        {projects.map((p, i) => (
          <ProjectCard key={p.id} project={p} index={i} featured={i === 0} />
        ))}
        {projects.length === 0 && (
          <EmptyState text="Our projects will be listed here soon." />
        )}
      </div>
    </div>
  </section>
);

export default Works;

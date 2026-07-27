export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <p className="project-stack">
        <strong>Tech stack:</strong> {project.techStack.join(', ')}
      </p>
      <div className="project-links">
        <a href={project.liveLink} target="_blank" rel="noreferrer">Live</a>
        <a href={project.repoLink} target="_blank" rel="noreferrer">Code</a>
      </div>
    </article>
  );
}

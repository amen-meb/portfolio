export default function SkillCard({ skill }) {
  return (
    <article className="skill-card">
      <div className="skill-icon">{skill.icon}</div>
      <h3>{skill.name}</h3>
    </article>
  );
}

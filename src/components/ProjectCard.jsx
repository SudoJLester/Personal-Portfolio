function ProjectCard({ id, title, category, description, stack, videoUrl, isCompleted, onViewDetails }) {
  const { theme } = useContext(ThemeContext);

  const ongoingAccent = theme === "dark" ? "#7fa6d6" : "#003366";
  const cardStyle = { borderLeft: `4px solid ${isCompleted ? "#f2a900" : ongoingAccent}` };

  return (
    <article className="project-card" style={cardStyle}>
      <div className="project-head">
        <h3>{title}</h3>
        <span className={isCompleted ? "status status--done" : "status status--ongoing"}>
          {isCompleted ? "Completed" : "Ongoing"}
        </span>
      </div>
      <p className="project-meta">{category}</p>
      <p>{description}</p>

      <ul className="tag-list" aria-label={`Tools used in ${title}`}>
        {stack.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>

      <div className="project-actions">
        <button
          type="button"
          className="btn"
          aria-label={`See highlights for ${title}`}
          onClick={() => onViewDetails(id)}
        >
          See highlights
        </button>

        {videoUrl && (
          <a
            href={videoUrl}
            className="btn btn--secondary"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View sample work for ${title} (opens in a new tab)`}
          >
            Sample Work
          </a>
        )}
      </div>
    </article>
  );
}

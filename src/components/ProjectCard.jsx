import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

function ProjectCard({ id, title, category, description, stack, embedUrl, isCompleted, onViewDetails }) {
  const { theme } = useContext(ThemeContext);

  // Inline style because the accent depends on both project status and the live theme.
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
      {embedUrl && (
        <div className="video-embed">
          <iframe
            src={embedUrl}
            title={`${title} video preview`}
            width="560"
            height="314"
            allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      )}
      <ul className="tag-list" aria-label={`Tools used in ${title}`}>
        {stack.map((tool) => (
          <li key={tool}>{tool}</li>
        ))}
      </ul>
      <button type="button" className="btn" aria-label={`See highlights for ${title}`} onClick={() => onViewDetails(id)}>
        See highlights
      </button>
    </article>
  );
}

export default ProjectCard;

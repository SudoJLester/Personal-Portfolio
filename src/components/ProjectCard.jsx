import React from "react";

function ProjectCard({ project, onViewDetails }) {
  return (
    <div className="project-card">
      <h3>{project.title}</h3>
      <p className="course-tag">Subject: {project.course}</p>
      <p className="tech-list">Tech: {project.techStack.join(", ")}</p>
      <p className={project.isCompleted ? "status-done" : "status-ongoing"}>
        {project.isCompleted ? "Completed" : "Ongoing APC Project"}
      </p>
      <button className="details-btn" onClick={() => onViewDetails(project)}>
        View Details
      </button>
    </div>
  );
}

export default ProjectCard;
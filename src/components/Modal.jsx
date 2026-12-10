import React from "react";
import { createPortal } from "react-dom";

function Modal({ project, onClose }) {
  if (!project) return null;

  return createPortal(
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h2>{project.title}</h2>
        <p><strong>Course:</strong> {project.course}</p>
        <p><strong>Tech Stack:</strong> {project.techStack.join(", ")}</p>
        <p>{project.description}</p>
        <button className="details-btn" onClick={onClose}>Close</button>
      </div>
    </div>,
    document.body
  );
}

export default Modal;
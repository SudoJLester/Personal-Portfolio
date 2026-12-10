import { useCallback, useMemo, useState, useTransition } from "react";
import FilterPills from "../components/FilterPills";
import LegacyBadge from "../components/LegacyBadge";
import Modal from "../components/Modal";
import ProjectCard from "../components/ProjectCard";
import { contacts, profile, projects, skillCategories, skills } from "../data/portfolioData";
import withLogger from "../hoc/withLogger";

const ALL = "All";
const SKILL_FILTERS = [ALL, ...skillCategories];

// Generic stroke icons; brand logos are left out on purpose.
const ICON_PATHS = {
  mail: "M3 6h18v12H3z M3 7l9 6 9-6",
  pin: "M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z M12 11.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  code: "M8 8l-4 4 4 4 M16 8l4 4-4 4 M13.5 6l-3 12",
  link: "M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1 M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1",
};

function Icon({ name }) {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICON_PATHS[name]} />
    </svg>
  );
}

function SkillList({ items, pending }) {
  if (!items.length) {
    return <p className="empty-state">No skills under this category yet. Pick another filter above.</p>;
  }

  return (
    <ul className={pending ? "skill-list is-pending" : "skill-list"} aria-busy={pending}>
      {items.map(({ id, name, detail }) => (
        <li key={id} className="skill-item">
          <span className="skill-name">{name}</span>
          <span className="skill-detail">{detail}</span>
        </li>
      ))}
    </ul>
  );
}

function Home() {
  const [category, setCategory] = useState(ALL);
  const [isPending, startTransition] = useTransition();
  const [openProjectId, setOpenProjectId] = useState(null);

  const visibleSkills = useMemo(
    () => (category === ALL ? skills : skills.filter((skill) => skill.category === category)),
    [category]
  );

  const handleFilter = useCallback((next) => {
    startTransition(() => setCategory(next));
  }, []);

  const openProject = useCallback((id) => setOpenProjectId(id), []);
  const closeProject = useCallback(() => setOpenProjectId(null), []);
  const activeProject = projects.find((project) => project.id === openProjectId);

  return (
    <>
      <section className="profile-hero" aria-labelledby="profile-name">
        <div
          className="profile-banner"
          style={profile.banner ? { backgroundImage: `url(${profile.banner})` } : undefined}
        />
        <div className="profile-head">
          <img
            className="avatar"
            src={profile.avatar}
            alt="Portrait of Lester Jimeno"
            width="120"
            height="120"
          />
          <div>
            <h1 id="profile-name">{profile.name}</h1>
            <p className="profile-subtitle muted">{profile.subtitle}</p>
            <ul className="tag-list" aria-label="Interests">
              {profile.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <div className="profile-layout">
        <div>
          <section className="section" aria-labelledby="about-heading">
            <h2 id="about-heading">About me</h2>
            {profile.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>

          <section className="section" aria-labelledby="skills-heading">
            <h2 id="skills-heading">Skills and experience</h2>
            <FilterPills label="Filter skills by category" options={SKILL_FILTERS} active={category} onChange={handleFilter} />
            <SkillList items={visibleSkills} pending={isPending} />
          </section>

          <section className="section" aria-labelledby="projects-heading">
            <h2 id="projects-heading">Featured work</h2>
            <ul className="project-list">
              {projects.map((project) => (
                <li key={project.id}>
                  <ProjectCard {...project} onViewDetails={openProject} />
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="contact-card" aria-labelledby="contact-heading">
          <h2 id="contact-heading">Get in touch</h2>
          <ul className="contact-list">
            {contacts.map(({ icon, label, value, href }) => (
              <li key={label}>
                <Icon name={icon} />
                <span>
                  <span className="contact-label">{label}</span>
                  {href ? <a href={href}>{value}</a> : <span>{value}</span>}
                </span>
              </li>
            ))}
          </ul>
          <LegacyBadge course="MOBPROG IT252" />
        </aside>
      </div>

            {activeProject && (
        <Modal title={activeProject.title} onClose={closeProject}>
          <p className="project-meta">
            {activeProject.category}, {activeProject.isCompleted ? "completed" : "ongoing"}
          </p>
          {activeProject.embedUrl && (
            <div className="video-embed">
              <iframe
                src={activeProject.embedUrl}
                title={`${activeProject.title} video preview`}
                width="560"
                height="314"
                allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          )}
          <ul className="highlight-list">
            {activeProject.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </Modal>
      )}

    </>
  );
}

export default withLogger(Home, "Home");

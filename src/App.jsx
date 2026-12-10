import React, { useState, useEffect, useMemo, useCallback, useTransition, useContext, Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider, ThemeContext } from "./context/ThemeContext";
import Header from "./components/Header";
import LegacyBadge from "./components/LegacyBadge";
import ProjectCard from "./components/ProjectCard";
import Modal from "./components/Modal";
import withLogger from "./hoc/withLogger";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import "./styles/global.css";
import "./styles/variables.scss";

// React Suspense (Lazy loading the Contact Form)
const ContactForm = lazy(() => import("./components/ContactForm"));

// Wrapping ProjectCard with our HOC
const LoggedProjectCard = withLogger(ProjectCard, "ProjectCard");

const PortfolioContent = () => {
  const { state } = useContext(ThemeContext);
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState("ALL");
  const [isPending, startTransition] = useTransition();

  // Sample APC Projects
  const projects = useMemo(() => [
    {
      id: 1,
      title: "R6 News & Patch Notes Portal",
      course: "WEBPROG",
      techStack: ["HTML5", "CSS Grid", "Responsive UI"],
      isCompleted: true,
      description: "Multi-page dark-themed patch notes blog featuring custom branding, sticky navigation, and responsive article grids."
    },
    {
      id: 2,
      title: "MOBPROG React Portfolio",
      course: "MOBPROG",
      techStack: ["React", "Sass", "React Router"],
      isCompleted: false,
      description: "Personal developer portfolio built with React Hooks, Context API, React Portals, and lazy-loaded routes."
    },
    {
      id: 3,
      title: "Azure Security & RBAC Lab",
      course: "CLDCOMP",
      techStack: ["Microsoft Azure", "NSG", "NGINX"],
      isCompleted: true,
      description: "Cloud infrastructure lab implementing resource locks, Role-Based Access Control, and firewall hardening on Linux VMs."
    }
  ], []);

  // useEffect Hook (Updates document title)
  useEffect(() => {
    document.title = `John Lester Jimeno | APC Portfolio (${filter})`;
  }, [filter]);

  // useMemo Hook (Filters projects cleanly)
  const filteredProjects = useMemo(() => {
    if (filter === "COMPLETED") {
      return projects.filter((project) => project.isCompleted);
    }
    return projects;
  }, [projects, filter]);

  // useCallback Hook (Memoizes modal handlers)
  const handleViewDetails = useCallback((project) => {
    setSelectedProject(project);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
  }, []);

  const handleFilterChange = (nextFilter) => {
    startTransition(() => {
      setFilter(nextFilter);
    });
  };

  return (
    <div className={state.darkMode ? "app-dark" : "app-light"}>
      <LegacyBadge />
      <Header />

      <main className="main-content">
        <Routes>
          <Route
            path="/"
            element={
              <Home>
                <div className="filter-bar">
                  <button
                    className={`filter-btn ${filter === "ALL" ? "active" : ""}`}
                    onClick={() => handleFilterChange("ALL")}
                  >
                    All Projects
                  </button>
                  <button
                    className={`filter-btn ${filter === "COMPLETED" ? "active" : ""}`}
                    onClick={() => handleFilterChange("COMPLETED")}
                  >
                    Completed Only
                  </button>
                </div>

                {isPending ? (
                  <p>Updating project list...</p>
                ) : (
                  <Projects>
                    {filteredProjects.map((project) => (
                      <LoggedProjectCard
                        key={project.id}
                        project={project}
                        onViewDetails={handleViewDetails}
                      />
                    ))}
                  </Projects>
                )}
              </Home>
            }
          />
          <Route
            path="/contact"
            element={
              <Suspense fallback={<p>Loading Contact Form...</p>}>
                <ContactForm />
              </Suspense>
            }
          />
        </Routes>
      </main>

      <Modal project={selectedProject} onClose={handleCloseModal} />
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Router>
        <PortfolioContent />
      </Router>
    </ThemeProvider>
  );
}

export default App;
import { motion } from "framer-motion";
import { FaFilePdf, FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import "./Projects.css";

const projects = [
  {
    title: "Une plateforme web de gestion centralisée",
    image: "/projects/duoinfonexus.png",
    description:
      "Une plateforme de gestion centralisée développée lors de mon stage pour gérer les produits, les catégories, les mouvements de stock et les utilisateurs à travers un tableau de bord moderne.",
    tech: ["Laravel", "React", "PostgreSQL", "Docker"],
    report: "/reports/Rapport_Mehdi_El_Moussaoui.pdf",
  },
  {
    title: "Système de Gestion de Salle de Sport",
    image: "/projects/ecommerce.png",
    description:
      "Un système complet de gestion de salle de sport permettant de simplifier l'inscription des membres, la gestion des abonnements, la planification des coachs et le suivi des paiements.",
    tech: ["Laravel", "MySQL"],
    github: "https://github.com/elmoussaoui4/Systeme_de_Gestion_de_Salle_de_Sport.git",
  },
  {
    title: "Site Portfolio",
    image: "/projects/portfolio.png",
    description:
      "Mon portfolio personnel présentant mes projets, mes compétences techniques et mon expérience, développé avec React et des technologies web modernes.",
    tech: ["React", "CSS", "Framer Motion"],
    demo: "#",
  },
  {
    title: "Une plateforme web de gestion de stock",
    image: "/projects/stock.png",
    description:
      "Gestion-Stock est une application web de point de vente et de gestion de stock, qui permet à un petit commerçant de gérer ses produits, enregistrer ses ventes et suivre automatiquement son bénéfice, le tout protégé par un code d’accès.",
    tech: ["Laravel", "React", "MySQL", "API"],
    report: "/reports/Projet_Gestion.pdf",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="projects-title"
        >
          <div className="section-eyebrow">
            <span className="section-index">03</span>
            <p>Mes réalisations</p>
          </div>
          <h2>Projets réalisés</h2>
          <div className="line" />
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.article
              key={index}
              className="project-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.55,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -6 }}
            >
              <div className="project-stage">
                <span className="project-number">0{index + 1}</span>
                <img
                  src={project.image}
                  alt={project.title}
                  className="project-image"
                />
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tech-list">
                  {project.tech.map((item, i) => (
                    <span key={i}>{item}</span>
                  ))}
                </div>

                <div className="project-buttons">
                  {project.report && (
                    <a
                      href={project.report}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-live"
                    >
                      <FaFilePdf />
                      Rapport
                    </a>
                  )}

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-github"
                    >
                      <FaGithub />
                      GitHub
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-live"
                    >
                      <FaExternalLinkAlt />
                      Démo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;

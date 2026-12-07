import { motion } from "framer-motion";
import { FaBriefcase, FaGraduationCap } from "react-icons/fa";
import "./Experience.css";

const experiences = [
  {
    icon: <FaBriefcase />,
    title: "Stagiaire Développeur Full Stack",
    company: "Duo Info",
    date: "2026",
    description:
      "Participation au développement de DuoInfoNexus, une plateforme de gestion centralisée. Travail avec Laravel, React, PostgreSQL et Docker pour créer des interfaces responsives et développer des fonctionnalités backend.",
  },
  {
    icon: <FaBriefcase />,
    title: "Projets personnels",
    company: "Autoformation",
    date: "2024 - 2026",
    description:
      "Réalisation de plusieurs applications Full Stack, notamment des systèmes de gestion de stock, des sites portfolio et un système de gestion de salle de sport.",
  },
  {
    icon: <FaGraduationCap />,
    title: "Projets personnels",
    company: "Autoformation",
    date: "2024 - 2026",
    description:
      "Développement de plusieurs projets personnels, notamment un site Portfolio et un système de gestion de salle de sport, afin d'améliorer mes compétences pratiques.",
  },
];

const Experience = () => {
  return (
    <section id="experience" className="experience">
      <div className="experience-container">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="experience-title"
        >
          <div className="section-eyebrow">
            <span className="section-index">04</span>
            <p>Expérience</p>
          </div>
          <h2>Mon parcours</h2>
          <div className="line" />
        </motion.div>

        <div className="timeline">
          {experiences.map((item, index) => (
            <motion.div
              key={index}
              className="timeline-item"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="timeline-icon">{item.icon}</div>

              <div className="timeline-card">
                <div className="timeline-card-header">
                  <div>
                    <h3>{item.title}</h3>
                    <h4>{item.company}</h4>
                  </div>
                  <span className="date">{item.date}</span>
                </div>

                <p>{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;

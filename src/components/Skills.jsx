import { motion } from "framer-motion";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaLaravel,
  FaGitAlt,
  FaDocker,
  FaJava,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiPostgresql,
  SiMysql,
  SiMongodb,
} from "react-icons/si";

import "./Skills.css";

const skills = [
  {
    name: "HTML5",
    icon: <FaHtml5 color="#E44D26" size={40} />,
    level: 95,
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt color="#1572B6" size={40} />,
    level: 70,
  },
  {
    name: "JavaScript",
    icon: <FaJs color="#F7DF1E" size={40} />,
    level: 50,
  },
  {
    name: "Java",
    icon: <FaJava color="#ED8B00" size={40} />,
    level: 40,
  },
  {
    name: "React",
    icon: <FaReact color="#61DAFB" size={40} />,
    level: 75,
  },
  {
    name: "Laravel",
    icon: <FaLaravel color="#FF2D20" size={40} />,
    level: 80,
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss color="#38BDF8" size={40} />,
    level: 70,
  },
  {
    name: "PostgreSQL",
    icon: <SiPostgresql color="#336791" size={40} />,
    level: 80,
  },
  {
    name: "MySQL",
    icon: <SiMysql color="#00758F" size={40} />,
    level: 85,
  },
  {
    name: "MongoDB",
    icon: <SiMongodb color="#47A248" size={40} />,
    level: 80,
  },
  {
    name: "Git",
    icon: <FaGitAlt color="#F05032" size={40} />,
    level: 90,
  },
  {
    name: "Docker",
    icon: <FaDocker color="#2496ED" size={40} />,
    level: 65,
  },
];

const Skills = () => {
  return (
    <section id="skills" className="skills">
      <div className="skills-container">
        <motion.div
          className="skills-title"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="section-eyebrow">
            <span className="section-index">02</span>
            <p>Mes compétences</p>
          </div>
          <h2>Technologies que j'utilise</h2>
          <div className="line" />
        </motion.div>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              key={index}
              className="skill-card"
              whileHover={{ y: -6 }}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.45,
                delay: index * 0.04,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="skill-card-header">
                <div className="skill-icon">{skill.icon}</div>
                <p className="percentage">{skill.level}%</p>
              </div>

              <h3>{skill.name}</h3>

              <div className="progress">
                <motion.div
                  className="progress-bar"
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.9, delay: 0.1 + index * 0.03, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;

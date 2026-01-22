import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

const skills = [
  {
    skill: "HTML+CSS",
    level: "intermediate",
    color: "#2662EA",
  },
  {
    skill: "JavaScript",
    level: "intermediate",
    color: "#EFD81D",
  },
  {
    skill: "Web Design",
    level: "intermediate",
    color: "#C3DCAF",
  },
  {
    skill: "Git and GitHub",
    level: "intermediate",
    color: "#E84F33",
  },
  {
    skill: "React",
    level: "beginner",
    color: "#60DAFB",
  },
  {
    skill: "Python",
    level: "intermediate",
    color: "#FF3B00",
  },
];

function App() {
  return (
    <div className="card">
      <Avatar />
      <div className="data">
        <Intro />
        {/* Should contain one Skill component
        for each web dev skill that you have,
        customized with props */}
        <SkillList />
      </div>
    </div>
  );
}

function Avatar() {
  return <img className="avatar" src="me.jpg" alt="Aaron Kipf" />;
}

function Intro() {
  return (
    <div>
      <h1>Aaron Kipf</h1>
      <p>
        Full Stack Web Developer with a passion for creating dynamic and
        responsive web applications.
      </p>
    </div>
  );
}

// <div className="skill-list">
//   <Skill skill="React" emoji="👶" color="#ff5252" />
//   <Skill skill="HTML+CSS" emoji="💪" color="#0096c7" />
//   <Skill skill="Python" emoji="💪" color="yellow" />
//   <Skill skill="SQL" emoji="💪" color="green" />
//   <Skill skill="JavaScript" emoji="💪" color="orange" />
//   <Skill skill="Git" emoji="💪" color="#BF77F6" />
// </div>

function SkillList() {
  return (
    <div className="skill-list">
      {skills.map((skill) => (
        <Skill skillObj={skill} key={skill.skill} />
      ))}
    </div>
  );
}

function Skill({ skillObj }) {
  const { skill, level, color } = skillObj;
  return (
    <div className="skill" style={{ backgroundColor: color }}>
      <span>{skill}</span>
      <span>
        {level === "beginner" && "👶"}
        {level === "intermediate" && "👍"}
        {level === "advanced" && "💪"}
      </span>
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);

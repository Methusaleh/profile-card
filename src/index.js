import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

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
  return (
    <img
      className="avatar"
      src="me.jpg"
      alt="Aaron Kipf"
    />
  );
}

function Intro() {
  return(
    <div>
      <h1>Aaron Kipf</h1>
      <p>Full Stack Web Developer with a passion for creating dynamic and responsive web applications.</p>
    </div>
  );
}

function SkillList() {
  return (
    <div className= "skill-list">
      <Skill skill="React" emoji="👶" color="#ff5252"/>
      <Skill skill="HTML+CSS" emoji="💪" color="#0096c7"/>
      <Skill skill="Python" emoji="💪" color="yellow"/>
      <Skill skill="SQL" emoji="💪" color="green"/>
      <Skill skill="JavaScript" emoji="💪" color="orange"/>
      <Skill skill="Git" emoji="💪" color="#BF77F6"/>
    </div>
  )
}

function Skill(props) {
  return (
    <div className="skill" style={{backgroundColor: props.color}}>
      <span>{props.skill}</span>
      <span>{props.emoji}</span>
    </div>
  )
}

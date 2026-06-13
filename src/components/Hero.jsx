import React from 'react';
import { useNavigate } from 'react-router-dom';  // ✅ import useNavigate
import voteCast from '../assets/img1.jpg';
import '../App.css'; 

const Hero = () => {
  const navigate = useNavigate();  // ✅ initialize navigate

  return (
    <div className="electra-container">
      <div className="left-box">
        <div className="intro">
          <h1 id="Quote">"Great change begins with a simple act — vote with responsibility, lead with purpose."</h1>
          <p>
            Voting is the foundation of democracy. It allows every citizen to influence how they are governed and who represents them.
            By voting, you help shape the policies that affect your daily life — from education to healthcare to justice.
            Every vote is a voice in the future of the country. A strong democracy thrives when its citizens participate.
          </p>
          <ul>
            <li>"Voting is not just a right — it's a responsibility."</li>
            <li>"One vote can shape the future of a nation."</li>
            <li>"Your voice matters. Your vote counts."</li>
            <li>"Elections belong to the people. Use your power wisely."</li>
            <li>"Don’t let others decide your future — vote!"</li>
          </ul>
        </div>

        <h3 id="Quote">One Vote ⟶ One Voice ⟶ One Nation</h3>
        <h4>-- Reminds citizens that democracy thrives when they contribute to building their shared future.</h4>
        <h4>-- Showcases unity and the transformative power of collective action.</h4>
                
        {/* ✅ Fix: use navigate function */}
        <button className="register-btn-vote" onClick={() => navigate('/VoterLogin')}>
          Cast Vote
        </button>
        <button className="register-btn-view" onClick={() => navigate('/PollingYears')}>
          View Result
        </button>
      </div>

      <div className="right-box">
        <img 
          src={voteCast} 
          alt="Voting" 
          style={{ width: "500px", maxWidth: "700px", height: "450px" }} 
        />
      </div>
    </div>
  );
};

export default Hero;

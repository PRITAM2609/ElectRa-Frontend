import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';

const Navbar = () => {
  const navigate = useNavigate();

  // ✅ Add missing states
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    /*fetch("http://localhost/create_db_if_not_exist.php")*/
    fetch("http://localhost/E-Voting(All)/EVotingPHP/create_db_if_not_exist.php")
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          console.log("DB init success:", data.message);
          setLoading(false);
        } else {
          console.error("DB init error:", data.message);
          setError("Database setup failed. Please contact the administrator.");
          setLoading(false);
        }
      })
      .catch(err => {
        console.error("DB fetch error:", err);
        setError("Database setup failed... Please contact the administrator.");
        setLoading(false);
      });
  }, []);


    // 🕓 While database is being initialized
  if (loading) {
    return (
      <div className="loading-screen">
        <h2>Setting up the system...</h2>
        <p>Please wait while we prepare the database.</p>
      </div>
    );
  }

  // ❌ If something went wrong
  if (error) {
    return (
      <div className="error-screen">
        <h2>{error}</h2>
      </div>
    );
  }

  return (
    <header className="navbar">
      <div className="logo">
        <p>Electra</p>
      </div>

      <div className="right-nav">
        <button className="register-btn" onClick={() => navigate('/VoterSignup')}>
          SignUp
        </button>
        <button className="register-btn" onClick={() => navigate('/VoterLogin')}>
          Voter Login
        </button>
        <button className="register-btn" onClick={() => navigate('/CandidateLogin')}>
          Candidate Login
        </button>
        <button className="register-btn" onClick={() => navigate('/AdminLogin')}>
          Admin Login
        </button>
      </div>
    </header>
  );
};

export default Navbar;

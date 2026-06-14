import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [showRolePopup, setShowRolePopup] = useState(true);
  const [showPasswordPopup, setShowPasswordPopup] = useState(false);

  const [password, setPassword] = useState("");

  const runDBSetup = () => {
    setLoading(true);

    fetch("http://localhost/E-Voting(All)/EVotingPHP/create_db_if_not_exist.php")
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setLoading(false);
          setShowPasswordPopup(false);
          setShowRolePopup(false);
        } else {
          setError("Database setup failed.");
          setLoading(false);
        }
      })
      .catch(() => {
        setError("Database setup failed.");
        setLoading(false);
      });
  };

  const handleRoleSelect = (role) => {
    if (role === "voter") {
      setShowRolePopup(false);
    } else {
      setShowPasswordPopup(true);
    }
  };

  const handlePasswordSubmit = () => {
    if (password === "Admin@123") {
      runDBSetup();
    } else {
      alert("Wrong password!");
    }
  };

  /* ================= ONLY POPUP STYLES ================= */

  const popupStyles = {
    overlay: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      background: "rgba(92, 65, 6, 0.65)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      zIndex: 999
    },

    box: {
      background: "rgba(21, 20, 20, 0.77)",
      padding: "25px",
      borderRadius: "10px",
      width: "320px",
      textAlign: "center"
    },

    button: {
      width: "100%",
      margin: "10px 0",
      padding: "10px",
      border: "none",
      background: "#ffff00d3",
      cursor: "pointer",
      fontWeight: "bold",
      borderRadius: "5px"
    },

    input: {
      width: "93%",
      background: "black",
      color: "white",
      padding: "10px",
      margin: "10px 0",
      border: "2px solid #0e5bdf",
      borderRadius: "5px"
    },

    loadingScreen: {
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center"
    }
  };

  /* ================= LOADING ================= */

  if (loading) {
    return (
      <div style={popupStyles.loadingScreen}>
        <h2>Setting up system...</h2>
        <p>Please wait while database is being prepared.</p>
      </div>
    );
  }

  /* ================= ERROR ================= */

  if (error) {
    return (
      <div style={popupStyles.loadingScreen}>
        <h2>{error}</h2>
      </div>
    );
  }

  return (
    <>
      {/* ROLE POPUP */}
      {showRolePopup && (
        <div style={popupStyles.overlay}>
          <div style={popupStyles.box}>
            <h2><b>Choose Mode</b></h2>

            <button
              style={popupStyles.button}
              onClick={() => handleRoleSelect("admin")}
            >
              Admin / Member (Setup DB)
            </button>

            <button
              style={popupStyles.button}
              onClick={() => handleRoleSelect("voter")}
            >
              Just Voter (Vote Only)
            </button>
          </div>
        </div>
      )}

      {/* PASSWORD POPUP */}
      {showPasswordPopup && (
        <div style={popupStyles.overlay}>
          <div style={popupStyles.box}>
            <h2>Admin Password</h2>

            <input
              style={popupStyles.input}
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              style={popupStyles.button}
              onClick={handlePasswordSubmit}
            >
              Submit
            </button>
          </div>
        </div>
      )}

      {/* YOUR ORIGINAL NAVBAR (UNCHANGED) */}
      {!showRolePopup && !showPasswordPopup && (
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
      )}
    </>
  );
};

export default Navbar;
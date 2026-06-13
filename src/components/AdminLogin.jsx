import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [error, setError] = useState('');

  const correctPassword = "Admin@123";

  const handleLogin = (e) => {
    e.preventDefault();
    if (password === correctPassword) {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError("Incorrect password! Try again.");
    }
  };

  const styles = {
    container: {
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)",
      fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      padding: "1rem",
      position: "relative",
      overflow: "hidden",
    },
    card: {
      background: "rgba(15, 15, 35, 0.95)",
      backdropFilter: "blur(25px)",
      borderRadius: "24px",
      padding: "3.5rem 3rem",
      width: "100%",
      maxWidth: "480px",
      boxShadow: `
        0 20px 60px rgba(0, 0, 0, 0.5),
        0 0 0 1px rgba(255, 255, 255, 0.05),
        inset 0 1px 0 rgba(255, 255, 255, 0.1)
      `,
      textAlign: "center",
      color: "#ffffff",
      position: "relative",
      zIndex: "2",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      animation: "fadeIn 0.6s ease-out",
    },
    title: {
      fontSize: "2.25rem",
      fontWeight: "800",
      marginBottom: "2.5rem",
      background: "linear-gradient(135deg, #00ffb3b6 0%, #00d5ffc4 100%)",
      backgroundClip: "text",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
      textShadow: "0 0 30px rgba(0, 255, 179, 0.4)",
      letterSpacing: "-0.5px",
    },
    input: {
      width: "90%",
      padding: "1rem 1.25rem",
      borderRadius: "16px",
      border: "1.5px solid rgba(0, 255, 179, 0.2)",
      outline: "none",
      fontSize: "1rem",
      marginBottom: "1.5rem",
      background: "rgba(10, 10, 25, 0.6)",
      color: "#ffffff",
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      fontFamily: "inherit",
    },
    inputFocus: {
      borderColor: "#00ffb3",
      boxShadow: "0 0 0 3px rgba(0, 255, 179, 0.15), 0 0 20px rgba(0, 255, 179, 0.3)",
      background: "rgba(15, 15, 35, 0.8)",
      transform: "translateY(-2px)",
    },
    btn: {
      width: "100%",
      padding: "1.1rem 2rem",
      borderRadius: "16px",
      border: "none",
      fontSize: "1.1rem",
      fontWeight: "700",
      cursor: "pointer",
      marginTop: "1rem",
      background: "linear-gradient(135deg, #00ffb3be 0%, #00b3ffba 50%, #0099ffa0 100%)",
      color: "#0a0a1a",
      transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      boxShadow: "0 8px 25px rgba(0, 179, 255, 0.3)",
      fontFamily: "inherit",
      letterSpacing: "0.5px",
      position: "relative",
      overflow: "hidden",
    },
    btnHover: {
      background: "linear-gradient(135deg, #00e6a1d2 0%, #0099ffd5 50%, #0077ffc9 100%)",
      boxShadow: "0 12px 35px rgba(0, 179, 255, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1)",
      transform: "translateY(-3px) scale(1.02)",
    },
    backBtn: {
      position: "absolute",
      top: "1.5rem",
      left: "1.5rem",
      background: "rgba(255, 255, 255, 0.05)",
      border: "1px solid rgba(255, 255, 255, 0.1)",
      borderRadius: "12px",
      color: "#00ffb3",
      fontSize: "0.95rem",
      cursor: "pointer",
      padding: "0.6rem 1rem",
      transition: "all 0.3s ease",
      backdropFilter: "blur(10px)",
      fontFamily: "inherit",
      fontWeight: "600",
    },
    backBtnHover: {
      background: "rgba(0, 255, 179, 0.1)",
      borderColor: "rgba(0, 255, 179, 0.3)",
      color: "#00e6a0",
      transform: "translateX(-2px)",
    },
    error: {
      color: "#ff6b6b",
      fontSize: "0.95rem",
      marginTop: "1rem",
      padding: "0.75rem 1rem",
      background: "rgba(255, 107, 107, 0.1)",
      borderRadius: "12px",
      border: "1px solid rgba(255, 107, 107, 0.2)",
      fontWeight: "500",
    },
    options: {
      display: "flex",
      flexDirection: "column",
      gap: "1.25rem",
      marginTop: "2.5rem",
    },
  };

  const keyframes = `
    @keyframes fadeIn {
      from { 
        opacity: 0; 
        transform: translateY(30px) scale(0.92); 
      }
      to { 
        opacity: 1; 
        transform: translateY(0) scale(1); 
      }
    }
    
    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }
  `;

  return (
    <>
      <style>{keyframes}</style>
      <div style={styles.container}>
        {!isAuthenticated ? (
          <form onSubmit={handleLogin} style={styles.card}>
            <button 
              style={styles.backBtn}
              onClick={() => navigate('/')}
              type="button"
              onMouseEnter={e => Object.assign(e.currentTarget.style, styles.backBtnHover)}
              onMouseLeave={e => Object.assign(e.currentTarget.style, styles.backBtn)}
            >
              ← Back
            </button>
            <h2 style={styles.title}>Admin Login</h2>
            <input
              type="password"
              placeholder="Enter Admin Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              onFocus={e => Object.assign(e.currentTarget.style, styles.inputFocus)}
              onBlur={e => Object.assign(e.currentTarget.style, styles.input)}
            />
            <button 
              type="submit" 
              style={styles.btn}
              onMouseEnter={e => Object.assign(e.currentTarget.style, styles.btnHover)}
              onMouseLeave={e => Object.assign(e.currentTarget.style, styles.btn)}
            >
              Login
            </button>
            {error && <p style={styles.error}>{error}</p>}
          </form>
        ) : (
          <div style={styles.card}>
            <button 
              style={styles.backBtn}
              onClick={() => navigate('/')}
              onMouseEnter={e => Object.assign(e.currentTarget.style, styles.backBtnHover)}
              onMouseLeave={e => Object.assign(e.currentTarget.style, styles.backBtn)}
            >
              ← Back
            </button>
            <h2 style={styles.title}>Admin Dashboard</h2>
            <div style={styles.options}>
              <button 
                style={styles.btn} 
                onMouseEnter={e => Object.assign(e.currentTarget.style, styles.btnHover)}
                onMouseLeave={e => Object.assign(e.currentTarget.style, styles.btn)}
                onClick={() => navigate('/UpdateExpiry')}
              >
                Update Expiry Status
              </button>
              <button 
                style={styles.btn} 
                onMouseEnter={e => Object.assign(e.currentTarget.style, styles.btnHover)}
                onMouseLeave={e => Object.assign(e.currentTarget.style, styles.btn)}
                onClick={() => navigate('/UpdateAuthenticate')}
              >
                Update Authenticate Status
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default AdminLogin;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const OTPVerify = () => {
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!/^[0-9]{4,6}$/.test(otp)) {
      setMessage("Please enter a valid 4-6 digit OTP");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      //const response = await fetch("http://localhost/verify_otp.php", {
      const response = await fetch("http://localhost/E-Voting(All)/EVotingPHP/verify_otp.php", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ otp }),
      });

      if (!response.ok) {
        throw new Error("Server error");
      }

      const data = await response.json();

      if (data.success) {
        setMessage("✅ OTP Verified Successfully!");
        setTimeout(() => navigate("/VotingPage"), 1000);
      } else {
        setMessage("❌ " + data.message);
      }
    } catch (error) {
      console.error(error);
      setMessage("Server error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        padding: "20px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          background: "rgba(15, 15, 35, 0.95)",
          backdropFilter: "blur(25px)",
          padding: "3rem 2.5rem",
          borderRadius: "24px",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          boxShadow: `
            0 20px 60px rgba(0, 0, 0, 0.5),
            0 0 0 1px rgba(255, 255, 255, 0.05),
            inset 0 1px 0 rgba(255, 255, 255, 0.1)
          `,
          textAlign: "center",
          width: "100%",
          maxWidth: "450px",
          color: "#ffffff",
          animation: "fadeIn 0.6s ease-out",
          position: "relative",
          zIndex: "2",
        }}
      >
        <h2
          style={{
            marginBottom: "1rem",
            fontSize: "2.25rem",
            fontWeight: "800",
            background: "linear-gradient(135deg, #00ffb3 0%, #00d4ff 100%)",
            backgroundClip: "text",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            textShadow: "0 0 30px rgba(0, 255, 179, 0.4)",
            letterSpacing: "-0.5px",
          }}
        >
          Verify OTP
        </h2>

        <p
          style={{
            marginBottom: "2rem",
            fontSize: "1rem",
            color: "rgba(255, 255, 255, 0.8)",
            lineHeight: "1.6",
            fontWeight: "400",
          }}
        >
          Enter the OTP sent to your WhatsApp number.
        </p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            placeholder="Enter OTP"
            style={{
              padding: "1rem 1.25rem",
              width: "90%",
              borderRadius: "16px",
              border: "1.5px solid rgba(0, 255, 179, 0.2)",
              background: "rgba(10, 10, 25, 0.6)",
              color: "#ffffff",
              fontSize: "1.1rem",
              marginBottom: "1.5rem",
              fontFamily: "inherit",
              textAlign: "center",
              letterSpacing: "0.5rem",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              outline: "none",
            }}
            onFocus={(e) => {
              e.target.style.borderColor = "#00ffb3";
              e.target.style.boxShadow = "0 0 0 3px rgba(0, 255, 179, 0.15), 0 0 20px rgba(0, 255, 179, 0.3)";
              e.target.style.background = "rgba(15, 15, 35, 0.8)";
              e.target.style.transform = "translateY(-2px)";
            }}
            onBlur={(e) => {
              e.target.style.borderColor = "rgba(0, 255, 179, 0.2)";
              e.target.style.boxShadow = "none";
              e.target.style.background = "rgba(10, 10, 25, 0.6)";
              e.target.style.transform = "translateY(0)";
            }}
          />

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "1.1rem 2rem",
              background: loading ? "rgba(255, 255, 255, 0.2)" : "linear-gradient(135deg, #00ffb3 0%, #00b3ff 50%, #0099ff 100%)",
              color: loading ? "rgba(255, 255, 255, 0.7)" : "#0a0a1a",
              border: "none",
              borderRadius: "16px",
              cursor: loading ? "not-allowed" : "pointer",
              fontSize: "1.1rem",
              fontWeight: "700",
              width: "100%",
              transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
              boxShadow: loading ? "none" : "0 8px 25px rgba(0, 179, 255, 0.3)",
              fontFamily: "inherit",
              letterSpacing: "0.5px",
              position: "relative",
              overflow: "hidden",
            }}
            onMouseOver={(e) => {
              if (!loading) {
                e.target.style.background = "linear-gradient(135deg, #00e6a0 0%, #0099ff 50%, #0077ff 100%)";
                e.target.style.boxShadow = "0 12px 35px rgba(0, 179, 255, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1)";
                e.target.style.transform = "translateY(-3px) scale(1.02)";
              }
            }}
            onMouseOut={(e) => {
              if (!loading) {
                e.target.style.background = "linear-gradient(135deg, #00ffb3 0%, #00b3ff 50%, #0099ff 100%)";
                e.target.style.boxShadow = "0 8px 25px rgba(0, 179, 255, 0.3)";
                e.target.style.transform = "translateY(0) scale(1)";
              }
            }}
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        {message && (
          <p
            style={{
              marginTop: "1.5rem",
              padding: "1rem",
              borderRadius: "12px",
              fontSize: "0.95rem",
              fontWeight: "600",
              background: message.startsWith("✅") 
                ? "rgba(0, 255, 179, 0.1)" 
                : message.startsWith("❌") 
                ? "rgba(255, 107, 107, 0.1)" 
                : "rgba(255, 255, 255, 0.1)",
              border: message.startsWith("✅") 
                ? "1px solid rgba(0, 255, 179, 0.2)" 
                : message.startsWith("❌") 
                ? "1px solid rgba(255, 107, 107, 0.2)" 
                : "1px solid rgba(255, 255, 255, 0.2)",
              color: message.startsWith("✅") 
                ? "#00ffb3" 
                : message.startsWith("❌") 
                ? "#ff6b6b" 
                : "rgba(255, 255, 255, 0.9)",
            }}
          >
            {message}
          </p>
        )}

        <style>
          {`
            @keyframes fadeIn {
              from {
                opacity: 0;
                transform: translateY(30px) scale(0.95);
              }
              to {
                opacity: 1;
                transform: translateY(0) scale(1);
              }
            }

            input::placeholder {
              color: rgba(255, 255, 255, 0.5);
              letter-spacing: normal;
            }

            @media (max-width: 480px) {
              div > div {
                padding: 2rem 1.5rem;
                margin: 1rem;
              }
              
              h2 {
                font-size: 1.8rem;
              }
            }
          `}
        </style>
      </div>
    </div>
  );
};

export default OTPVerify;
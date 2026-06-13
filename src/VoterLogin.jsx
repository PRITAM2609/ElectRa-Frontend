import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const VoterLogin = () => {
  const [showTwilioNote, setShowTwilioNote] = useState(false);
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!/^[0-9]{10}$/.test(mobile)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }
    setShowTwilioNote(true);
  };

  const handleTwilioConfirm = async () => {
    setLoading(true);
    try {
      //const response = await fetch("http://localhost/login1php.php", {
      const response = await fetch("http://localhost/E-Voting(All)/EVotingPHP/login1php.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "Accept": "application/json"
        },
        body: new URLSearchParams({ mobile }),
        credentials: "include",
        mode: "cors"
      });

      const data = await response.json();
      console.log("Server Response:", data);

      if (data.success) {
        setShowTwilioNote(false);
        alert("OTP sent successfully to your WhatsApp!");
        navigate("/verify_otp", { state: { mobile } });
      } else {
        setShowTwilioNote(false);
        alert(data.message || "Something went wrong.");
      }
    } catch (error) {
      console.error("Error:", error);
      setShowTwilioNote(false);
      alert("Failed to connect to server. Check console and server logs.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: "100vh", 
      background: "linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)", 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center", 
      fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif", 
      padding: "20px",
      position: "relative",
      overflow: "hidden"
    }}>
      <form 
        onSubmit={handleSubmit} 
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
        <h2 style={{ 
          marginBottom: "1.5rem", 
          fontSize: "2.25rem", 
          fontWeight: "800", 
          background: "linear-gradient(135deg, #00ffb3 0%, #00d4ff 100%)", 
          backgroundClip: "text", 
          WebkitBackgroundClip: "text", 
          WebkitTextFillColor: "transparent",
          textShadow: "0 0 30px rgba(0, 255, 179, 0.4)",
          letterSpacing: "-0.5px",
        }}>
          Voter Login
        </h2>

        <p style={{
          marginBottom: "2rem",
          fontSize: "1rem",
          color: "rgba(255, 255, 255, 0.8)",
          lineHeight: "1.6",
          fontWeight: "400",
        }}>
          Please enter your registered mobile number to receive an OTP.
        </p>

        <input
          type="tel"
          required
          pattern="[0-9]{10}"
          onKeyDown={(e) => { if (!/[0-9]/.test(e.key) && e.key !== "Backspace") e.preventDefault(); }}
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          placeholder="10-digit Mobile Number"
          style={{ 
            padding: "1rem 1.25rem", 
            width: "90%", 
            borderRadius: "16px", 
            border: "1.5px solid rgba(0, 255, 179, 0.2)", 
            background: "rgba(10, 10, 25, 0.6)", 
            color: "#ffffff", 
            fontSize: "1rem", 
            marginBottom: "2rem",
            fontFamily: "inherit",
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

        <input
          type="submit"
          value="Send OTP"
          style={{ 
            padding: "1.1rem 2rem", 
            background: "linear-gradient(135deg, #00ffb3 0%, #00b3ff 50%, #0099ff 100%)", 
            color: "#0a0a1a", 
            border: "none", 
            borderRadius: "16px", 
            cursor: "pointer", 
            fontSize: "1.1rem", 
            fontWeight: "700", 
            width: "100%",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            boxShadow: "0 8px 25px rgba(0, 179, 255, 0.3)",
            fontFamily: "inherit",
            letterSpacing: "0.5px",
            position: "relative",
            overflow: "hidden",
          }}
          onMouseOver={(e) => {
            e.target.style.background = "linear-gradient(135deg, #00e6a0 0%, #0099ff 50%, #0077ff 100%)";
            e.target.style.boxShadow = "0 12px 35px rgba(0, 179, 255, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1)";
            e.target.style.transform = "translateY(-3px) scale(1.02)";
          }}
          onMouseOut={(e) => {
            e.target.style.background = "linear-gradient(135deg, #00ffb3 0%, #00b3ff 50%, #0099ff 100%)";
            e.target.style.boxShadow = "0 8px 25px rgba(0, 179, 255, 0.3)";
            e.target.style.transform = "translateY(0) scale(1)";
          }}
        />

        <p style={{
          marginTop: "2rem",
          fontSize: "0.9rem",
          color: "rgba(255, 255, 255, 0.6)",
          fontWeight: "500",
        }}>
          Secure access for verified voters only.
        </p>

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
            }

            @media (max-width: 480px) {
              form {
                padding: 2rem 1.5rem;
                margin: 1rem;
              }
              
              h2 {
                font-size: 1.8rem;
              }
            }
          `}
        </style>
      </form>

      {showTwilioNote && (
        <div style={{ 
          position: "fixed", 
          top: 0, 
          left: 0, 
          width: "100vw", 
          height: "100vh", 
          background: "rgba(10, 12, 20, 0.92)", 
          backdropFilter: "blur(12px)",
          display: "flex", 
          justifyContent: "center", 
          alignItems: "center", 
          zIndex: 9999 
        }}>
          <div style={{ 
            background: "rgba(15, 15, 35, 0.95)",
            backdropFilter: "blur(25px)",
            color: "#fff", 
            padding: "2.5rem", 
            borderRadius: "20px", 
            border: "1px solid rgba(255, 255, 255, 0.15)",
            boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)",
            maxWidth: "500px", 
            textAlign: "left",
            animation: "fadeIn 0.4s ease-out",
          }}>
            <h3 style={{ 
              color: "#ff0000ff", 
              marginBottom: "1rem",
              fontSize: "1.5rem",
              fontWeight: "700"
            }}>
              ⚠️ Important Note
            </h3>
            <p style={{
              color: "rgba(255, 255, 255, 0.9)",
              lineHeight: "1.6",
              marginBottom: "1.5rem",
              fontSize: "1rem"
            }}>
              Before OTP can be sent, send the message <b style={{color: "#00ffb3"}}>"join bottom-leaving"</b> to <b style={{color: "#00ffb3"}}>+14155238886</b> on WhatsApp (Twilio Sandbox setup).
            </p>
            <button
              onClick={handleTwilioConfirm}
              disabled={loading}
              style={{ 
                background: loading ? "rgba(255, 255, 255, 0.2)" : "linear-gradient(135deg, #00ffb3 0%, #00b3ff 100%)", 
                color: loading ? "rgba(255, 255, 255, 0.7)" : "#0a0a1a", 
                border: "none", 
                padding: "1rem 1.5rem", 
                borderRadius: "12px", 
                cursor: loading ? "not-allowed" : "pointer", 
                fontWeight: "700", 
                width: "100%", 
                marginTop: "1rem",
                transition: "all 0.3s ease",
                fontSize: "1rem"
              }}
              onMouseOver={(e) => {
                if (!loading) {
                  e.target.style.transform = "translateY(-2px)";
                  e.target.style.boxShadow = "0 8px 20px rgba(0, 179, 255, 0.3)";
                }
              }}
              onMouseOut={(e) => {
                if (!loading) {
                  e.target.style.transform = "translateY(0)";
                  e.target.style.boxShadow = "none";
                }
              }}
            >
              {loading ? "Sending OTP..." : "✅ I have sent the message"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoterLogin;
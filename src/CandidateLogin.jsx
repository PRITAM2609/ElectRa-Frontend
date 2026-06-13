import React, { useState } from "react";

const CandidateLogin = () => {
  const [mobile, setMobile] = useState("");
  const [aadhar, setAadhar] = useState("");
  const [showTwilioNote, setShowTwilioNote] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(mobile)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }
    if (!/^[0-9]{12}$/.test(aadhar)) {
      alert("Please enter a valid 12-digit Aadhar number.");
      return;
    }

    setShowTwilioNote(true); // show popup
  };

  const handleTwilioConfirm = () => {
    setLoading(true);

    // Continue real form submit after confirming Twilio
    const form = document.getElementById("candidate-login-form");
    form.submit();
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
      <form
        id="candidate-login-form"
        method="POST"
        //action="http://localhost/candidateLogin.php"
        action="http://localhost/E-Voting(All)/EVotingPHP/candidateLogin.php"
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
          Candidate Login
        </h2>

        <p
          style={{
            marginBottom: "2.5rem",
            fontSize: "1rem",
            color: "rgba(255, 255, 255, 0.8)",
            lineHeight: "1.6",
            fontWeight: "400",
          }}
        >
          Please enter your registered mobile number & Aadhar UID to receive an OTP.
        </p>

        {/* MOBILE */}
        <div style={{ position: "relative", marginBottom: "2rem" }}>
          <input
            type="text"
            name="mobile"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            pattern="[0-9]{10}"
            required
            style={{
              padding: "1rem 1.25rem",
              width: "90%",
              borderRadius: "16px",
              border: "1.5px solid rgba(0, 255, 179, 0.2)",
              outline: "none",
              fontSize: "1rem",
              background: "rgba(10, 10, 25, 0.6)",
              color: "#ffffff",
              fontFamily: "inherit",
              transition: "all 0.3s ease",
            }}
          />
          <label
            style={{
              position: "absolute",
              top: mobile ? "-10px" : "1rem",
              left: "1.25rem",
              fontSize: mobile ? "0.8rem" : "1rem",
              color: mobile ? "#00ffb3" : "rgba(255, 255, 255, 0.6)",
              transition: "all 0.3s",
              background: mobile ? "rgba(15, 15, 35, 0.9)" : "transparent",
              padding: mobile ? "0 0.5rem" : "0",
              borderRadius: "4px",
            }}
          >
            10-digit Mobile Number
          </label>
        </div>

        {/* AADHAR */}
        <div style={{ position: "relative", marginBottom: "2.5rem" }}>
          <input
            type="text"
            name="aadhar"
            value={aadhar}
            onChange={(e) => setAadhar(e.target.value)}
            pattern="[0-9]{12}"
            required
            style={{
              padding: "1rem 1.25rem",
              width: "90%",
              borderRadius: "16px",
              border: "1.5px solid rgba(0, 255, 179, 0.2)",
              outline: "none",
              fontSize: "1rem",
              background: "rgba(10, 10, 25, 0.6)",
              color: "#ffffff",
              fontFamily: "inherit",
              transition: "all 0.3s ease",
            }}
          />
          <label
            style={{
              position: "absolute",
              top: aadhar ? "-10px" : "1rem",
              left: "1.25rem",
              fontSize: aadhar ? "0.8rem" : "1rem",
              color: aadhar ? "#00ffb3" : "rgba(255, 255, 255, 0.6)",
              transition: "all 0.3s",
              background: aadhar ? "rgba(15, 15, 35, 0.9)" : "transparent",
              padding: aadhar ? "0 0.5rem" : "0",
              borderRadius: "4px",
            }}
          >
            12-digit Aadhar UID
          </label>
        </div>

        {/* BUTTON */}
        <button
          type="submit"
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
            transition: "all 0.3s ease",
          }}
        >
          Send OTP
        </button>

        <p
          style={{
            marginTop: "2rem",
            fontSize: "0.9rem",
            color: "rgba(255, 255, 255, 0.6)",
          }}
        >
          Secure access for verified candidates only.
        </p>
      </form>

      {/* POPUP (same as VoterLogin) */}
      {showTwilioNote && (
        <div
          style={{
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
            zIndex: 9999,
          }}
        >
          <div
            style={{
              background: "rgba(15, 15, 35, 0.95)",
              padding: "2.5rem",
              borderRadius: "20px",
              border: "1px solid rgba(255, 255, 255, 0.15)",
              boxShadow:
                "0 20px 60px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)",
              maxWidth: "500px",
              color: "#fff",
              animation: "fadeIn 0.4s ease-out",
            }}
          >
            <h3
              style={{
                color: "#ff0000",
                marginBottom: "1rem",
                fontSize: "1.5rem",
                fontWeight: "700",
              }}
            >
              ⚠️ Important Note
            </h3>

            <p
              style={{
                color: "rgba(255, 255, 255, 0.9)",
                marginBottom: "1.5rem",
                lineHeight: "1.6",
              }}
            >
              Before OTP can be sent, please send the message{" "}
              <b style={{ color: "#00ffb3" }}>"join bottom-leaving"</b> to{" "}
              <b style={{ color: "#00ffb3" }}>+14155238886</b> on WhatsApp (Twilio Sandbox setup).
            </p>

            <button
              onClick={handleTwilioConfirm}
              disabled={loading}
              style={{
                background: loading
                  ? "rgba(255, 255, 255, 0.2)"
                  : "linear-gradient(135deg, #00ffb3 0%, #00b3ff 100%)",
                color: loading ? "rgba(255, 255, 255, 0.7)" : "#0a0a1a",
                border: "none",
                padding: "1rem 1.5rem",
                borderRadius: "12px",
                cursor: loading ? "not-allowed" : "pointer",
                fontWeight: "700",
                width: "100%",
                transition: "all 0.3s ease",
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

export default CandidateLogin;

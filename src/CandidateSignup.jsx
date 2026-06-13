import React, { useState } from "react";
import BJPLogo from "./assets/BJP.jpg";
import INCLogo from "./assets/INC.jpg";
import AAPLogo from "./assets/AAP.jpg";
import TMCLogo from "./assets/TMC.jpg";
import BSPLogo from "./assets/BSP.jpg";
import CPILogo from "./assets/CPI.jpg";
import CPIMLogo from "./assets/CPI-M.jpg";
import NOTALogo from "./assets/NOTA.jpg";

const partyLogos = {
  BJP: BJPLogo,
  INC: INCLogo,
  AAP: AAPLogo,
  TMC: TMCLogo,
  BSP: BSPLogo,
  CPI: CPILogo,
  "CPI-M": CPIMLogo,
  NOTA: NOTALogo,
};

// Party short forms mapping
const partyShortForms = {
  BJP: "BJP",
  INC: "INC",
  AAP: "AAP",
  TMC: "TMC",
  BSP: "BSP",
  CPI: "CPI",
  "CPI-M": "CPIM",
  NOTA: "NOTA",
};

export default function CandidateSignup() {
  const [mobile, setMobile] = useState("");
  const [voterDetails, setVoterDetails] = useState(null);
  const [candidateData, setCandidateData] = useState({
    election_year: new Date().getFullYear().toString(),
    election_cons: "",
    election_assembly: "",
    election_ward: "",
    party_name: "",
  });
  const [step, setStep] = useState("mobile"); // mobile → candidateForm → preview
  const [loading, setLoading] = useState(false);

  const fetchVoterDetails = async () => {
    if (!/^\d{10}$/.test(mobile)) {
      alert("Please enter a valid 10-digit mobile number");
      return;
    }
    setLoading(true);
    try {
      //const res = await fetch("http://localhost:80/get_voter_details.php", {
      const res = await fetch("http://localhost/E-Voting(All)/EVotingPHP/get_voter_details.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        mode: "cors",
        body: JSON.stringify({ mobile }),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const text = await res.text();
      let data;
      try {
        data = JSON.parse(text);
      } catch (e) {
        console.error("Non-JSON response from server:", text);
        alert("Server returned an unexpected response. Check server logs.");
        setLoading(false);
        return;
      }

      if (data.success) {
        setVoterDetails(data.data);
        setStep("candidateForm");
      } else {
        alert(data.message || "Could not fetch voter details");
      }
    } catch (err) {
      console.error("Fetch error:", err);
      if (err.name === "TypeError" && err.message.includes("fetch")) {
        alert(
          "Cannot connect to server. Please ensure:\n1. XAMPP/WAMP is running\n2. PHP server is on port 80\n3. Files are in htdocs folder"
        );
      } else {
        alert(`Server error: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleCandidateChange = (e) => {
    setCandidateData({ ...candidateData, [e.target.name]: e.target.value });
  };

  const handleSubmitCandidate = async () => {
    if (!voterDetails) {
      alert("No voter details to submit");
      return;
    }

    // Check required voter fields
    const requiredVoterFields = [
      "voter_uid",
      "aadhar_uid",
      "name",
      "house_no",
      "street_name",
      "location",
      "pincode",
      "state",
      "city",
      "mob",
      "constituency",
      "assembly",
      "ward_no",
      "gender",
      "father_or_husband_name",
    ];

    const missingFields = requiredVoterFields.filter(
      (field) => !voterDetails[field]
    );
    if (missingFields.length > 0) {
      alert(`Missing required voter details: ${missingFields.join(", ")}`);
      return;
    }

    if (!candidateData.party_name) {
      alert("Please select a political party");
      return;
    }

    // Transform data for backend
    const payload = {
      voter_uid: voterDetails.voter_uid,
      aadhar_uid: voterDetails.aadhar_uid,
      name: voterDetails.name,
      age: voterDetails.age || "",
      house_no: voterDetails.house_no,
      street_name: voterDetails.street_name,
      location: voterDetails.location,
      pincode: voterDetails.pincode,
      state: voterDetails.state,
      city: voterDetails.city,
      mob: voterDetails.mob || mobile,
      constituency: voterDetails.constituency,
      assembly: voterDetails.assembly,
      ward_no: voterDetails.ward_no,
      email: voterDetails.email || "",
      gender: voterDetails.gender,
      father_or_husband_name: voterDetails.father_or_husband_name,

      // Candidate data
      election: candidateData.election_year,
      election_cons: candidateData.election_cons,
      election_assembly: candidateData.election_assembly,
      election_ward: candidateData.election_ward,
      party_name: candidateData.party_name,
      party_shortform:
        partyShortForms[candidateData.party_name] || candidateData.party_name,
      // send only filename (e.g., "BJP.jpg")
      logo: `${candidateData.party_name}.jpg`,
    };

    console.log("Submitting payload:", payload);

    setLoading(true);
    try {
      //const res = await fetch("http://localhost:80/submit_candidate1.php", {
      const res = await fetch("http://localhost/E-Voting(All)/EVotingPHP/submit_candidate1.php", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        mode: "cors",
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const text = await res.text();
      console.log("Server response:", text);
      let data;
      try {
        data = JSON.parse(text);
      } catch (e) {
        console.error("Non-JSON response from server:", text);
        alert(`Server returned unexpected response: ${text.substring(0, 200)}`);
        return;
      }

      if (data.success) {
        alert("Candidate registered successfully!");
        setStep("mobile");
        setVoterDetails(null);
        setCandidateData({
          election_year: new Date().getFullYear().toString(),
          election_cons: "",
          election_assembly: "",
          election_ward: "",
          party_name: "",
        });
        setMobile("");
      } else {
        const errorMsg = data.message || data.error || "Unknown error occurred";
        console.error("Submission failed:", data);
        alert(`Submission failed: ${errorMsg}`);
      }
    } catch (err) {
      console.error("Submit error:", err);
      if (err.name === "TypeError" && err.message.includes("fetch")) {
        alert(
          "Cannot connect to server. Please ensure:\n1. XAMPP/WAMP is running\n2. PHP server is on port 80\n3. Files are in htdocs folder"
        );
      } else {
        alert(`Network error: ${err.message}`);
      }
    } finally {
      setLoading(false);
    }
  };

  const renderDetails = (obj) => {
    if (!obj || typeof obj !== "object") return null;
    const entries = Object.entries(obj);
    return (
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "8px",
        }}
      >
        {entries.map(([k, v]) => {
          const label = k
            .replace(/_/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());
          const value = v === null || v === "" ? "—" : String(v);
          return (
            <div
              key={k}
              style={{
                background: "#0f1720",
                borderRadius: 8,
                padding: "10px",
                color: "#e6eef8",
                fontSize: 14,
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.02)",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: "#89a0bf",
                  marginBottom: 6,
                }}
              >
                {label}
              </div>
              <div style={{ fontWeight: 600 }}>{value}</div>
            </div>
          );
        })}
      </div>
    );
  };

  const styles = {
    container: {
      minHeight: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #141e30, #243b55)",
      padding: "20px",
      fontFamily: "Segoe UI, Tahoma, Geneva, Verdana, sans-serif",
    },
    card: {
      width: "100%",
      maxWidth: "820px",
      background: "#0b0b0b",
      borderRadius: "12px",
      padding: "26px",
      boxShadow: "0 8px 25px rgba(0,0,0,0.35)",
      color: "#e6eef8",
    },
    title: {
      fontSize: "22px",
      fontWeight: "700",
      color: "#dbeafe",
      marginBottom: "8px",
      textAlign: "center",
    },
    subtitle: {
      fontSize: "14px",
      color: "#9fb0cc",
      marginBottom: "18px",
      textAlign: "center",
    },
    input: {
      width: "100%",
      padding: "12px 14px",
      marginBottom: "12px",
      border: "1px solid #223a54",
      background: "#071227",
      borderRadius: "8px",
      fontSize: "15px",
      color: "#e6eef8",
    },
    btn: {
      display: "inline-block",
      padding: "10px 18px",
      borderRadius: "8px",
      border: "none",
      cursor: "pointer",
      fontSize: "15px",
      transition: "all 0.18s ease",
      margin: "6px",
    },
    btnPrimary: { background: "#0ea5e9", color: "#022137" },
    btnSecondary: {
      background: "#0b1220",
      color: "#9fb0cc",
      border: "1px solid #203a56",
    },
    detailsBox: {
      background: "#071427",
      borderRadius: "8px",
      padding: "14px",
      textAlign: "left",
      fontSize: "14px",
      marginBottom: "14px",
      overflowX: "auto",
      maxHeight: "360px",
    },
    btnGroup: {
      display: "flex",
      justifyContent: "space-between",
      gap: "10px",
      marginTop: "16px",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {step === "mobile" && (
          <div>
            <h2 style={styles.title}>Candidate Signup</h2>
            <p style={styles.subtitle}>
              Enter the registered mobile number to fetch voter details
            </p>
            <input
              type="text"
              value={mobile}
              onChange={(e) =>
                setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))
              }
              maxLength={10}
              placeholder="Mobile Number (10 digits)"
              style={styles.input}
            />
            <div style={{ textAlign: "center" }}>
              <button
                style={{ ...styles.btn, ...styles.btnPrimary }}
                onClick={fetchVoterDetails}
                disabled={loading}
              >
                {loading ? "Fetching..." : "Fetch Details"}
              </button>
            </div>
          </div>
        )}

        {step === "candidateForm" && voterDetails && (
          <div>
            <h2 style={styles.title}>Voter Details</h2>
            <p style={{ ...styles.subtitle, textAlign: "center" }}>
              Verify the details below and add candidate-specific fields
            </p>
            <div style={styles.detailsBox}>{renderDetails(voterDetails)}</div>

            <h3
              style={{
                ...styles.subtitle,
                textAlign: "left",
                marginTop: 6,
              }}
            >
              Candidate Additional Info
            </h3>
            <input
              type="text"
              name="election_year"
              placeholder="Election Year"
              value={candidateData.election_year}
              onChange={handleCandidateChange}
              style={styles.input}
            />
            <input
              type="text"
              name="election_cons"
              placeholder="Election Constituency"
              value={candidateData.election_cons}
              onChange={handleCandidateChange}
              style={styles.input}
            />
            <input
              type="text"
              name="election_assembly"
              placeholder="Election Assembly"
              value={candidateData.election_assembly}
              onChange={handleCandidateChange}
              style={styles.input}
            />
            <input
              type="text"
              name="election_ward"
              placeholder="Election Ward Number"
              value={candidateData.election_ward}
              onChange={handleCandidateChange}
              style={styles.input}
            />

            <select
              name="party_name"
              value={candidateData.party_name}
              onChange={handleCandidateChange}
              style={styles.input}
            >
              <option value="">-- Select Party --</option>
              <option value="BJP">Bharatiya Janata Party (BJP)</option>
              <option value="INC">Indian National Congress (INC)</option>
              <option value="AAP">Aam Aadmi Party (AAP)</option>
              <option value="TMC">All India Trinamool Congress (TMC)</option>
              <option value="BSP">Bahujan Samaj Party (BSP)</option>
              <option value="CPI">Communist Party of India (CPI)</option>
              <option value="CPI-M">
                Communist Party of India (Marxist) (CPI-M)
              </option>
              <option value="NOTA">NOTA</option>
            </select>

            {candidateData.party_name && (
              <div style={{ textAlign: "center", marginTop: "10px" }}>
                <img
                  src={partyLogos[candidateData.party_name]}
                  alt={`${candidateData.party_name} logo`}
                  style={{
                    maxWidth: "120px",
                    borderRadius: "6px",
                    objectFit: "contain",
                  }}
                  onError={(e) => (e.target.style.display = "none")}
                />
              </div>
            )}

            <div style={{ textAlign: "center", marginTop: 8 }}>
              <button
                style={{ ...styles.btn, ...styles.btnSecondary }}
                onClick={() => setStep("preview")}
              >
                Preview
              </button>
              <button
                style={{ ...styles.btn, ...styles.btnPrimary }}
                onClick={() => setStep("preview")}
              >
                Go to Preview
              </button>
            </div>
          </div>
        )}

        {step === "preview" && (
          <div>
            <h2 style={styles.title}>Final Preview</h2>
            <p style={styles.subtitle}>
              Confirm all details below before submitting
            </p>

            <h3 style={{ color: "#9fb0cc" }}>Voter Details</h3>
            <div style={styles.detailsBox}>{renderDetails(voterDetails)}</div>

            <h3 style={{ color: "#9fb0cc" }}>Candidate Details</h3>
            <div style={styles.detailsBox}>
              {renderDetails({
                ...candidateData,
                party_shortform:
                  partyShortForms[candidateData.party_name] ||
                  candidateData.party_name,
              })}
            </div>

            {candidateData.party_name && (
              <div style={{ textAlign: "center", marginTop: "10px" }}>
                <img
                  src={partyLogos[candidateData.party_name]}
                  alt={`${candidateData.party_name} logo`}
                  style={{
                    maxWidth: "120px",
                    borderRadius: "6px",
                    objectFit: "contain",
                  }}
                />
              </div>
            )}

            <div style={styles.btnGroup}>
              <button
                style={{ ...styles.btn, ...styles.btnSecondary }}
                onClick={() => setStep("candidateForm")}
                disabled={loading}
              >
                Edit
              </button>
              <button
                style={{ ...styles.btn, ...styles.btnPrimary }}
                onClick={handleSubmitCandidate}
                disabled={loading}
              >
                {loading ? "Submitting..." : "Submit"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

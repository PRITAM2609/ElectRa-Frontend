import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AAP from "../assets/AAP.jpg";
import BJP from "../assets/BJP.jpg";
import BSP from "../assets/BSP.jpg";
import CPI from "../assets/CPI.jpg";
import CPIM from "../assets/CPI-M.jpg";
import INC from "../assets/INC.jpg";
import TMC from "../assets/TMC.jpg";
import NOTA from "../assets/NOTA.jpg";

const VotingPage = () => {
  const navigate = useNavigate();
  const [isVoting, setIsVoting] = useState(false);
  const [selectedParty, setSelectedParty] = useState(null);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isLoading, setIsLoading] = useState(true);

  const [voterInfo, setVoterInfo] = useState({
    constituency_id: null,
    ward_no_id: null,
    assembly_id: null,
    mob_id: null,
    gender: null,
    remarks: 0, // ✅ New field to store remarks
  });

  const parties = [
    { id: 1, name: "AAP", fullName: "Aam Aadmi Party", logo: AAP },
    { id: 2, name: "BJP", fullName: "Bharatiya Janata Party", logo: BJP },
    { id: 3, name: "BSP", fullName: "Bahujan Samaj Party", logo: BSP },
    { id: 4, name: "CPI", fullName: "Communist Party of India", logo: CPI },
    { id: 5, name: "CPI-M", fullName: "Communist Party of India (Marxist)", logo: CPIM },
    { id: 6, name: "INC", fullName: "Indian National Congress", logo: INC },
    { id: 7, name: "TMC", fullName: "All India Trinamool Congress", logo: TMC },
    { id: 8, name: "NOTA", fullName: "None of the Above", logo: NOTA },
  ];

  // ---------------- Mask Mobile ----------------
  const maskMobile = (mob) => {
    if (!mob) return "N/A";
    const str = mob.toString();
    if (str.length <= 2) return str;
    return str.slice(0, -2).replace(/\d/g, "x") + str.slice(-2);
  };

  // ---------------- Fetch voter info ----------------
  const fetchVoterInfo = async () => {
    setIsLoading(true);
    try {
      //const res = await fetch("http://localhost/show_voter.php?action=getData", {
      const res = await fetch("http://localhost/E-Voting(All)/EVotingPHP/show_voter.php?action=getData", {
        credentials: "include",
      });
      const data = await res.json();
      if (data.success && data.voter) {
        const parseValue = (value) => {
          if (value === null || value === undefined || value === "") return 0;
          const num = parseInt(value);
          return isNaN(num) ? 0 : num;
        };
        setVoterInfo({
          constituency_id: parseValue(data.voter.constituency_id || data.voter.constituency),
          ward_no_id: parseValue(data.voter.ward_no_id || data.voter.ward_no),
          assembly_id: parseValue(data.voter.assembly_id || data.voter.assembly),
          mob_id: parseValue(data.voter.mob_id || data.voter.mobile),
          gender: data.voter.gender || "N/A",
          remarks: parseInt(data.voter.remarks || 0),
        });
      } else {
        setVoterInfo({ constituency_id: 0, ward_no_id: 0, assembly_id: 0, mob_id: 0, gender: "N/A", remarks: 0 });
      }
    } catch (err) {
      console.error("Error fetching voter info:", err);
      setVoterInfo({ constituency_id: 0, ward_no_id: 0, assembly_id: 0, mob_id: 0, gender: "N/A", remarks: 0 });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVoterInfo();
  }, []);

  // ---------------- Send vote to backend ----------------
  const sendVoteToDB = (partyId) => {
    //fetch("http://localhost/submit_cast.php", {
    fetch("http://localhost/E-Voting(All)/EVotingPHP/submit_cast.php", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        constituency: voterInfo.constituency_id,
        ward_no: voterInfo.ward_no_id,
        assembly: voterInfo.assembly_id,
        party_id: partyId,
        mobile: voterInfo.mob_id,
        gender: voterInfo.gender,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) alert(`✅ ${data.message}`);
        else alert(`❌ ${data.message}`);
      })
      .catch((err) => {
        console.error("Error sending vote:", err);
        alert("❌ Network error occurred while submitting vote");
      });
  };

  // ---------------- Timer ----------------
  useEffect(() => {
    if (isVoting && timeLeft > 0) {
      const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timer);
    }

    if (timeLeft === 0 && isVoting) {
      alert("⏰ Time expired! Voting closed.");
      const voteToSend = selectedParty ? selectedParty.id : 0;
      sendVoteToDB(voteToSend);
      navigate("/");
    }
  }, [isVoting, timeLeft, selectedParty, navigate]);

  // ---------------- Enter Voting Zone ----------------
  const handleGiveVote = async () => {
    try {
      // Refetch voter info to get latest remarks
      await fetchVoterInfo();

      if (voterInfo.remarks === 1) {
        alert("❌ You have already cast your vote. Cannot enter the voting zone.");
        return;
      }

      if (
        window.confirm(
          "Now you will be entering the voting zone.\nA timer of 30 sec will start.\nIf you do not cast your vote in that time, the page will close.\n\nProceed?"
        )
      ) {
        setIsVoting(true);
        setTimeLeft(30);
      }
    } catch (err) {
      console.error("Error checking voting eligibility:", err);
      alert("❌ Unable to verify voting eligibility. Please try again later.");
    }
  };

  // ---------------- Submit Vote ----------------
  const handleSubmitVote = () => {
    if (!selectedParty) {
      alert("⚠️ Please select a party before submitting.");
      return;
    }

    if (
      window.confirm(
        `Are you sure you want to vote for ${selectedParty.fullName}? This action cannot be undone.`
      )
    ) {
      sendVoteToDB(selectedParty.id);
      setTimeout(() => navigate("/"), 2000);
    }
  };

  const displayVoterInfo = (value) => {
    if (isLoading) return "Loading...";
    if (value === null || value === undefined) return "N/A";
    return value;
  };

  // ---------------- Render ----------------
  return (
    <div>
      <style>{`
        body { margin:0; font-family: Arial, sans-serif; background: linear-gradient(135deg, #343536b5, #000000ff); min-height:100vh; }
        .voting-container { max-width: 800px; margin: 40px auto; padding: 25px; background: #ffffffa1; border-radius: 12px; box-shadow: 0px 6px 18px rgba(0,0,0,0.15); backdrop-filter: blur(10px); }
        h2 { text-align:center; color:#1a237e; margin-bottom:25px; font-size:2rem; }
        .voter-info { margin-bottom:20px; text-align:left; font-size:16px; font-weight:bold; color:black; background:#f8f9fa; padding:15px; border-radius:8px; border-left:4px solid #1a797eff; }
        .party-grid { display:grid; grid-template-columns:1fr 1fr; gap:16px; }
        .party-option { display:flex; align-items:center; justify-content:space-between; border:2px solid #ddd; padding:12px 16px; border-radius:10px; background:#fafafa; transition:all 0.3s ease; cursor:pointer; }
        .party-option:hover { background:#e8f0fe; border-color:#3f51b5; transform:translateY(-2px); box-shadow:0 4px 8px rgba(0,0,0,0.1); }
        .party-option.selected { background:#e3f2fd; border-color:#1a797eff; box-shadow:0 4px 12px rgba(26,121,126,0.3); }
        .party-info { display:flex; align-items:center; gap:12px; }
        .party-logo { width:50px; height:50px; border-radius:8px; border:1px solid #ccc; object-fit:contain; background:#fff; padding:5px; }
        .party-text strong { font-size:15px; color:#0d47a1; }
        .party-text span { font-size:13px; color:#555; }
        .submit-btn { width:40%; padding:14px; margin:10px; background:#1a797eff; color:#fff; font-size:16px; border:none; border-radius:8px; cursor:pointer; transition:all 0.3s ease; font-weight:bold; }
        .submit-btn:hover:enabled { background:#3949ab; transform:translateY(-2px); box-shadow:0 4px 8px rgba(0,0,0,0.2); }
        .submit-btn:disabled { background:#cccccc; cursor:not-allowed; transform:none; box-shadow:none; }
        .timer { text-align:center; font-weight:bold; margin-bottom:15px; color:#d32f2f; font-size:1.2rem; background:#ffebee; padding:10px; border-radius:8px; border:2px solid #d32f2f; }
        .button-container { text-align:center; margin-top:20px; display:flex; justify-content:center; gap:20px; }
        @media(max-width:768px){ .party-grid{grid-template-columns:1fr;} .button-container{flex-direction:column; align-items:center;} .submit-btn{width:80%;} }
      `}</style>

      <div className="voting-container">
        <h2>🗳️ Cast Your Vote</h2>

        <div className="voter-info">
          <p>Constituency ID: {displayVoterInfo(voterInfo.constituency_id)}</p>
          <p>Assembly ID: {displayVoterInfo(voterInfo.assembly_id)}</p>
          <p>Ward No ID: {displayVoterInfo(voterInfo.ward_no_id)}</p>
          <p>Mobile: {maskMobile(voterInfo.mob_id)}</p>
          <p>Gender: {displayVoterInfo(voterInfo.gender)}</p>
        </div>

        {isVoting && (
          <div className="timer">
            ⏳ Time left: {timeLeft} second{timeLeft !== 1 ? "s" : ""}
          </div>
        )}

        <div className="party-grid">
          {parties.map((party) => (
            <div
              key={party.id}
              className={`party-option ${selectedParty?.id === party.id ? "selected" : ""}`}
              onClick={() => isVoting && setSelectedParty(party)}
            >
              <div className="party-info">
                <img src={party.logo} alt={party.name} className="party-logo" />
                <div className="party-text">
                  <strong>{party.id}. {party.fullName}</strong>
                  <span>({party.name})</span>
                </div>
              </div>
              {isVoting && (
                <input
                  type="radio"
                  name="party"
                  value={party.id}
                  checked={selectedParty?.id === party.id}
                  onChange={() => setSelectedParty(party)}
                  className="radio-input"
                />
              )}
            </div>
          ))}
        </div>

        <div className="button-container">
          <button className="submit-btn" onClick={handleGiveVote} disabled={isVoting || isLoading}>
            {isLoading ? "Loading..." : "Enter Voting Zone"}
          </button>

          <button className="submit-btn" onClick={handleSubmitVote} disabled={!isVoting || !selectedParty || isLoading}>
            Submit Vote
          </button>
        </div>

        {selectedParty && isVoting && (
          <div style={{ textAlign:"center", marginTop:"20px", padding:"10px", background:"#e8f5e8", borderRadius:"8px", border:"2px solid #4caf50" }}>
            <strong>Selected: {selectedParty.fullName}</strong>
          </div>
        )}
      </div>
    </div>
  );
};

export default VotingPage;

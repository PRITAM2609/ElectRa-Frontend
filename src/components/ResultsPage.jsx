import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ReactECharts from "echarts-for-react";

import AAP from "../assets/AAP.jpg";
import BJP from "../assets/BJP.jpg";
import BSP from "../assets/BSP.jpg";
import CPI from "../assets/CPI.jpg";
import CPIM from "../assets/CPI-M.jpg";
import INC from "../assets/INC.jpg";
import TMC from "../assets/TMC.jpg";
import NOTA from "../assets/NOTA.jpg";

const partyLogos = { AAP, BJP, BSP, CPI, "CPI-M": CPIM, INC, TMC, NOTA };
const partyFullNames = {
  AAP: "Aam Aadmi Party",
  BJP: "Bharatiya Janata Party",
  BSP: "Bahujan Samaj Party",
  CPI: "Communist Party of India",
  "CPI-M": "Communist Party of India (Marxist)",
  INC: "Indian National Congress",
  TMC: "Trinamool Congress",
  NOTA: "None of the Above",
};
const allParties = ["AAP", "BJP", "BSP", "CPI", "CPI-M", "INC", "TMC", "NOTA"];
const partyColors = ["#f44336", "#2196f3", "#4caf50", "#ff9800", "#9c27b0", "#03a9f4", "#795548", "#607d8b"];

const pollNoMapping = {
  0: "Not_Casted",
  1: "AAP",
  2: "BJP",
  3: "BSP",
  4: "CPI",
  5: "CPI-M",
  6: "INC",
  7: "TMC",
  8: "NOTA",
};

const ResultsPage = () => {
  const navigate = useNavigate();
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [winner, setWinner] = useState(null);
  const [showCharts, setShowCharts] = useState(false);
  const [view, setView] = useState("first");
  const [wardReport, setWardReport] = useState([]);
  const [voteStats, setVoteStats] = useState([]);
  const [expandedWard, setExpandedWard] = useState(null);

  const [showDownloadForm, setShowDownloadForm] = useState(false);
  const [formData, setFormData] = useState({ constituency: "", assembly: "" });
  const [csvContent, setCsvContent] = useState("");
  const [csvFileName, setCsvFileName] = useState("");
  const [showDownloadPopup, setShowDownloadPopup] = useState(false);
  const [csvError, setCsvError] = useState("");

  const toggleWard = (wardKey) => {
    setExpandedWard((prev) => (prev === wardKey ? null : wardKey));
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        //const res = await fetch("http://localhost/get_poll_results.php");
        const res = await fetch("http://localhost/E-Voting(All)/EVotingPHP/get_poll_results.php");
        const data = await res.json();

        if (!data.success) {
          setError(data.message || "Failed to fetch results");
          setLoading(false);
          return;
        }

        const totalResults = data.results || [];
        const voteMap = {};
        totalResults.forEach((r) => {
          voteMap[r.party_name] = r.votes;
        });
        const finalResults = allParties.map((p) => ({
          party_name: p,
          full_name: partyFullNames[p],
          votes: voteMap[p] || 0,
        }));
        finalResults.sort((a, b) => b.votes - a.votes);
        const maxVotes = finalResults[0]?.votes || 0;
        const secondMaxVotes = finalResults[1]?.votes || 0;

        setWinner({
          party_name: finalResults[0]?.party_name || "",
          full_name: finalResults[0]?.full_name || "",
          votes: maxVotes,
          margin: maxVotes - secondMaxVotes,
          logo: partyLogos[finalResults[0]?.party_name] || "",
        });
        setResults(finalResults);

        const rawPolls = data.ward_data || [];
        const wardMap = {};
        rawPolls.forEach((r) => {
          const key = `${r.constituency}-${r.assembly}-${r.ward_no}`;
          if (!wardMap[key]) {
            wardMap[key] = { constituency: r.constituency, assembly: r.assembly, ward_no: r.ward_no, Not_Casted: 0 };
            allParties.forEach((p) => (wardMap[key][p] = 0));
          }
          const partyKey = pollNoMapping[r.poll_no] || "Not_Casted";
          if (partyKey === "Not_Casted") wardMap[key]["Not_Casted"] += 1;
          else wardMap[key][partyKey] += 1;
        });
        setWardReport(Object.values(wardMap));

        setVoteStats(data.vote_stats || []);
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Error fetching data from server.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLogout = () => navigate("/");

  const handleOpenDownloadForm = () => {
    setFormData({ constituency: "", assembly: "" });
    setCsvContent("");
    setCsvFileName("");
    setCsvError("");
    setShowDownloadForm(true);
  };

  const handleCloseDownloadForm = () => {
    setShowDownloadForm(false);
    setCsvError("");
  };

  const safeToNumber = (val) => {
    if (val === null || val === undefined) return NaN;
    if (typeof val === "number") return Number(val);
    const trimmed = String(val).trim();
    if (trimmed === "") return NaN;
    return Number(trimmed);
  };

  const buildCSV = (constituencyNum, assemblyNum) => {
    const wardHeaders = ["Constituency", "Assembly", "Ward No", ...allParties, "Not Casted"];
    const voterHeaders = [
      "Constituency",
      "Assembly",
      "Ward No",
      "Total Voter",
      "Male Voter",
      "Female Voter",
      "Polled Vote",
      "Male Polled",
      "Female Polled",
      "% of Vote",
      "NOTA",
    ];

    const filteredWard = wardReport.filter((r) => {
      const rc = safeToNumber(r.constituency);
      const ra = safeToNumber(r.assembly);
      return rc === constituencyNum && ra === assemblyNum;
    });

    const filteredVoter = voteStats.filter((v) => {
      const vc = safeToNumber(v.constituency);
      const va = safeToNumber(v.assembly);
      return vc === constituencyNum && va === assemblyNum;
    });

    const rows = [];

    rows.push("Ward Wise Report");
    rows.push(wardHeaders.join(","));
    filteredWard.forEach((r) => {
      const row = [
        `"${r.constituency}"`,
        `"${r.assembly}"`,
        `"${r.ward_no}"`,
        ...allParties.map((p) => `"${r[p] ?? 0}"`),
        `"${r.Not_Casted ?? 0}"`,
      ];
      rows.push(row.join(","));
    });
    if (filteredWard.length === 0) {
      rows.push('"--no rows matched--"');
    }

    rows.push("");

    rows.push("Voter Statistics");
    rows.push(voterHeaders.join(","));
    filteredVoter.forEach((v) => {
      const row = [
        `"${v.constituency}"`,
        `"${v.assembly}"`,
        `"${v.ward_no}"`,
        `"${v.total_voter ?? ""}"`,
        `"${v.male_voter ?? ""}"`,
        `"${v.female_voter ?? ""}"`,
        `"${v.polled_vote ?? ""}"`,
        `"${v.male_polled ?? ""}"`,
        `"${v.female_polled ?? ""}"`,
        `"${v.vote_percentage ?? ""}"`,
        `"${v.nota ?? ""}"`,
      ];
      rows.push(row.join(","));
    });
    if (filteredVoter.length === 0) {
      rows.push('"--no rows matched--"');
    }

    return rows.join("\n");
  };

  const handleSubmitDownloadForm = (e) => {
    e.preventDefault();
    setCsvError("");

    const cVal = safeToNumber(formData.constituency);
    const aVal = safeToNumber(formData.assembly);

    if (Number.isNaN(cVal) || Number.isNaN(aVal)) {
      setCsvError("Please enter valid numeric Constituency and Assembly numbers.");
      return;
    }

    const csv = buildCSV(cVal, aVal);
    const filename = `${String(cVal)}_${String(aVal)}.csv`;

    setCsvContent(csv);
    setCsvFileName(filename);
    setShowDownloadForm(false);
    setShowDownloadPopup(true);
  };

  const triggerDownload = () => {
    if (!csvContent) return;
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = csvFileName || "constituency_assembly.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  const glassOverlayStyle = {
    position: "fixed",
    inset: 0,
    background: "rgba(10, 12, 20, 0.92)",
    backdropFilter: "blur(12px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 9999,
  };

  const glassModalStyle = {
    width: "min(500px, 92%)",
    borderRadius: "20px",
    padding: "2.5rem",
    background: "rgba(15, 15, 35, 0.95)",
    backdropFilter: "blur(25px)",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.05)",
    color: "#ffffff",
    fontFamily: "'Inter', sans-serif",
    animation: "fadeIn 0.4s ease-out",
  };

  const animatedPopupStyle = {
    position: "fixed",
    right: "20px",
    bottom: "20px",
    zIndex: 10000,
    width: "min(480px, 92%)",
    maxWidth: "480px",
    borderRadius: "16px",
    padding: "1.5rem",
    background: "rgba(15, 15, 35, 0.95)",
    backdropFilter: "blur(25px)",
    border: "1px solid rgba(255, 255, 255, 0.15)",
    boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
    color: "#fff",
    display: "flex",
    alignItems: "center",
    gap: "1rem",
    animation: "popup-enter 0.5s cubic-bezier(.2,.9,.3,1)",
  };

  const downloadButtonStyle = {
    padding: "0.8rem 1.5rem",
    borderRadius: "12px",
    border: "none",
    cursor: "pointer",
    fontWeight: 700,
    fontSize: "0.9rem",
    background: "linear-gradient(135deg, #00ffb3 0%, #00b3ff 100%)",
    color: "#0a0a1a",
    boxShadow: "0 8px 25px rgba(0, 179, 255, 0.3)",
    transition: "all 0.3s ease",
  };

  const popupKeyframes = `
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(20px) scale(0.95); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes popup-enter {
      0% { transform: translateY(20px) scale(0.96); opacity: 0; }
      60% { transform: translateY(-8px) scale(1.02); opacity: 1; }
      100% { transform: translateY(0) scale(1); opacity: 1; }
    }
    @keyframes pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.04); }
      100% { transform: scale(1); }
    }
  `;

  return (
    <div style={{ 
      minHeight: "100vh", 
      padding: "1.5rem", 
      background: "linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%)",
      fontFamily: "'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      color: "#ffffff"
    }}>
      <style>{popupKeyframes}</style>

      {/* Header */}
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center", 
        maxWidth: "1000px", 
        margin: "0 auto 2rem auto",
        padding: "0 1rem"
      }}>
        <h1 style={{ 
          fontSize: "2.25rem",
          fontWeight: "800",
          background: "linear-gradient(135deg, #00ffb3 0%, #00d4ff 100%)",
          backgroundClip: "text",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          textShadow: "0 0 30px rgba(0, 255, 179, 0.4)",
          margin: 0
        }}>
          Election Results
        </h1>
        <button
          onClick={handleLogout}
          style={{ 
            padding: "0.8rem 1.5rem", 
            background: "rgba(255, 255, 255, 0.1)",
            backdropFilter: "blur(10px)",
            color: "#fff", 
            border: "1px solid rgba(255, 255, 255, 0.2)",
            borderRadius: "12px", 
            cursor: "pointer",
            fontWeight: "600",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
            e.currentTarget.style.transform = "translateY(-2px)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
            e.currentTarget.style.transform = "translateY(0)";
          }}
        >
          Logout
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: "center", padding: "3rem" }}>
          <p style={{ fontSize: "1.2rem", color: "rgba(255, 255, 255, 0.8)" }}>Loading results...</p>
        </div>
      ) : error ? (
        <div style={{ textAlign: "center", padding: "3rem" }}>
          <p style={{ fontSize: "1.2rem", color: "#ff6b6b" }}>{error}</p>
        </div>
      ) : (
        <>
          {/* Winner Card */}
          {winner && (
            <div style={{ 
              maxWidth: "1000px", 
              margin: "0 auto 2rem auto", 
              background: "rgba(15, 15, 35, 0.8)",
              backdropFilter: "blur(20px)",
              padding: "1.5rem 2rem", 
              borderRadius: "20px", 
              border: "1px solid rgba(255, 255, 255, 0.1)",
              textAlign: "center", 
              display: "flex", 
              alignItems: "center", 
              justifyContent: "center", 
              gap: "1.5rem",
              boxShadow: "0 10px 40px rgba(0, 0, 0, 0.3)"
            }}>
              <img src={winner.logo} alt={winner.party_name} style={{ 
                width: "80px", 
                height: "80px", 
                borderRadius: "12px", 
                objectFit: "contain",
                border: "2px solid rgba(255, 255, 255, 0.1)"
              }} />
              <div>
                <h2 style={{ 
                  color: "#00ffb3", 
                  marginBottom: "0.5rem",
                  fontSize: "1.5rem",
                  fontWeight: "700"
                }}>
                  Winner: <strong>{winner.full_name} ({winner.party_name})</strong>
                </h2>
                <p style={{ fontSize: "1.1rem", fontWeight: "600", color: "rgba(255, 255, 255, 0.9)" }}>
                  Total Votes: {winner.votes} | Margin: {winner.margin}
                </p>
              </div>
            </div>
          )}

          {/* First Table */}
          {view === "first" && (
            <div style={{ 
              maxWidth: "1000px", 
              margin: "0 auto", 
              position: "relative",
              background: "rgba(15, 15, 35, 0.8)",
              backdropFilter: "blur(20px)",
              borderRadius: "20px",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              overflow: "hidden"
            }}>
              <table style={{ 
                width: "100%", 
                borderCollapse: "collapse",
                marginBottom: "0"
              }}>
                <thead>
                  <tr style={{ 
                    background: "linear-gradient(135deg, rgba(0, 255, 179, 0.2), rgba(0, 179, 255, 0.2))",
                    backdropFilter: "blur(10px)"
                  }}>
                    <th style={{ padding: "1rem", border: "1px solid rgba(255, 255, 255, 0.1)", fontWeight: "600" }}>Logo</th>
                    <th style={{ padding: "1rem", border: "1px solid rgba(255, 255, 255, 0.1)", fontWeight: "600" }}>Party / Opponent</th>
                    <th style={{ padding: "1rem", border: "1px solid rgba(255, 255, 255, 0.1)", fontWeight: "600" }}>Total Votes</th>
                  </tr>
                </thead>
                <tbody>
                  {results.map((row, index) => (
                    <tr key={row.party_name} style={{ 
                      textAlign: "center", 
                      backgroundColor: index % 2 === 0 ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0.02)",
                      transition: "all 0.3s ease"
                    }}>
                      <td style={{ padding: "1rem" }}>
                        <img src={partyLogos[row.party_name]} alt={row.party_name} style={{ 
                          width: "50px", 
                          height: "50px", 
                          borderRadius: "8px", 
                          objectFit: "contain" 
                        }} />
                      </td>
                      <td style={{ padding: "1rem", fontSize: "1rem", fontWeight: "600", color: "rgba(255, 255, 255, 0.9)" }}>
                        {row.full_name} ({row.party_name})
                      </td>
                      <td style={{ padding: "1rem", fontSize: "1rem", fontWeight: "600", color: "rgba(255, 255, 255, 0.9)" }}>
                        {row.votes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Charts toggle */}
              <button
                onClick={() => setShowCharts(!showCharts)}
                style={{
                  position: "absolute", 
                  right: "1rem", 
                  top: "1rem",
                  background: "rgba(255, 255, 255, 0.1)",
                  backdropFilter: "blur(10px)",
                  color: "#fff", 
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  borderRadius: "50%", 
                  width: "40px", 
                  height: "40px", 
                  fontSize: "1.2rem", 
                  cursor: "pointer",
                  transition: "all 0.3s ease"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.2)";
                  e.currentTarget.style.transform = "scale(1.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                {showCharts ? "×" : "≡"}
              </button>

              {showCharts && (
                <div style={{ 
                  display: "flex", 
                  flexWrap: "wrap", 
                  justifyContent: "space-around", 
                  gap: "1.5rem", 
                  padding: "1.5rem",
                  background: "rgba(0, 0, 0, 0.2)",
                  borderTop: "1px solid rgba(255, 255, 255, 0.1)"
                }}>
                  <div style={{ flex: "1 1 300px", minWidth: "300px" }}>
                    <h4 style={{ textAlign: "center", color: "rgba(255, 255, 255, 0.9)", marginBottom: "1rem" }}>Pie Chart</h4>
                    <ReactECharts
                      option={{
                        tooltip: { trigger: 'item' },
                        series: [{ 
                          type: 'pie', 
                          radius: ['40%', '70%'], 
                          data: results.map((r, i) => ({ 
                            value: r.votes, 
                            name: r.party_name, 
                            itemStyle: { color: partyColors[i] } 
                          })), 
                          emphasis: { scale: true, scaleSize: 10 } 
                        }]
                      }}
                      style={{ height: "250px" }}
                    />
                  </div>

                  <div style={{ flex: "1 1 300px", minWidth: "300px" }}>
                    <h4 style={{ textAlign: "center", color: "rgba(255, 255, 255, 0.9)", marginBottom: "1rem" }}>Bar Chart</h4>
                    <ReactECharts
                      option={{
                        xAxis: { type: "category", data: results.map(r => r.party_name) },
                        yAxis: { type: "value" },
                        series: [{ 
                          data: results.map((r, i) => ({ 
                            value: r.votes, 
                            itemStyle: { color: partyColors[i] } 
                          })), 
                          type: "bar" 
                        }],
                        tooltip: { trigger: "axis" }
                      }}
                      style={{ height: "250px" }}
                    />
                  </div>
                </div>
              )}

              {/* Buttons to 2nd/3rd table + Download Results */}
              <div style={{ 
                padding: "1.5rem", 
                display: "flex", 
                justifyContent: "center", 
                gap: "1rem", 
                alignItems: "center",
                background: "rgba(0, 0, 0, 0.2)",
                borderTop: "1px solid rgba(255, 255, 255, 0.1)"
              }}>
                <button 
                  onClick={() => setView("second")} 
                  style={{ 
                    padding: "0.8rem 1.5rem", 
                    background: "linear-gradient(135deg, #00ffb3 0%, #00b3ff 100%)",
                    color: "#0a0a1a", 
                    border: "none", 
                    borderRadius: "10px",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 8px 20px rgba(0, 179, 255, 0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  Ward Wise Report
                </button>
                <button 
                  onClick={() => setView("third")} 
                  style={{ 
                    padding: "0.8rem 1.5rem", 
                    background: "linear-gradient(135deg, #00b3ff 0%, #0099ff 100%)",
                    color: "#0a0a1a", 
                    border: "none", 
                    borderRadius: "10px",
                    fontWeight: "600",
                    cursor: "pointer",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 8px 20px rgba(0, 179, 255, 0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  Vote Stats
                </button>

                <button
                  onClick={handleOpenDownloadForm}
                  style={{
                    padding: "0.8rem 1.5rem",
                    background: "linear-gradient(135deg, #b08cff 0%, #7f7fff 100%)",
                    color: "#0a0a1a",
                    border: "none",
                    borderRadius: "10px",
                    fontWeight: "700",
                    cursor: "pointer",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 8px 20px rgba(124, 77, 255, 0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  Download Results
                </button>
              </div>
            </div>
          )}

          {/* Second Table (Ward Wise Report) */}
          {view === "second" && wardReport.length > 0 && (
            <div style={{ maxWidth: "95%", margin: "0 auto" }}>
              <button
                onClick={() => setView("first")}
                style={{ 
                  marginBottom: "1rem", 
                  padding: "0.8rem 1.5rem", 
                  background: "rgba(255, 255, 255, 0.1)",
                  backdropFilter: "blur(10px)",
                  color: "#fff", 
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  borderRadius: "10px",
                  cursor: "pointer",
                  transition: "all 0.3s ease"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                ← Back to Results
              </button>
              
              <div style={{
                background: "rgba(15, 15, 35, 0.8)",
                backdropFilter: "blur(20px)",
                borderRadius: "20px",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                overflow: "hidden",
                boxShadow: "0 10px 40px rgba(0, 0, 0, 0.3)"
              }}>
                <h3 style={{ 
                  padding: "1.5rem", 
                  margin: 0,
                  background: "linear-gradient(135deg, rgba(0, 255, 179, 0.1), rgba(0, 179, 255, 0.1))",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                  color: "#00ffb3"
                }}>
                  Ward Wise Report
                </h3>
                
                <div style={{ overflowX: "auto", maxHeight: "70vh", overflowY: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead style={{ 
                      background: "rgba(0, 255, 179, 0.1)",
                      position: "sticky", 
                      top: 0, 
                      zIndex: 1 
                    }}>
                      <tr>
                        <th style={{ padding: "1rem", border: "1px solid rgba(255, 255, 255, 0.1)", fontWeight: "600" }}>Constituency</th>
                        <th style={{ padding: "1rem", border: "1px solid rgba(255, 255, 255, 0.1)", fontWeight: "600" }}>Assembly</th>
                        <th style={{ padding: "1rem", border: "1px solid rgba(255, 255, 255, 0.1)", fontWeight: "600" }}>Ward No</th>
                        {allParties.map(p => (
                          <th key={p} style={{ padding: "1rem", border: "1px solid rgba(255, 255, 255, 0.1)", fontWeight: "600" }}>
                            {p}
                          </th>
                        ))}
                        <th style={{ padding: "1rem", border: "1px solid rgba(255, 255, 255, 0.1)", fontWeight: "600" }}>Not Casted</th>
                      </tr>
                    </thead>
                    <tbody>
                      {wardReport.map((r, idx) => {
                        const wardKey = `${r.constituency}-${r.assembly}-${r.ward_no}`;
                        return (
                          <React.Fragment key={wardKey}>
                            <tr
                              style={{ 
                                textAlign: "center", 
                                backgroundColor: idx % 2 === 0 ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0.02)",
                                cursor: "pointer", 
                                color: "rgba(255, 255, 255, 0.9)",
                                transition: "all 0.3s ease"
                              }}
                              onClick={() => toggleWard(wardKey)}
                              onMouseEnter={(e) => {
                                e.currentTarget.style.backgroundColor = "rgba(0, 255, 179, 0.1)";
                              }}
                              onMouseLeave={(e) => {
                                e.currentTarget.style.backgroundColor = idx % 2 === 0 ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0.02)";
                              }}
                            >
                              <td style={{ padding: "1rem" }}>{r.constituency}</td>
                              <td style={{ padding: "1rem" }}>{r.assembly}</td>
                              <td style={{ padding: "1rem" }}>{r.ward_no}</td>
                              {allParties.map(p => <td key={p} style={{ padding: "1rem" }}>{r[p]}</td>)}
                              <td style={{ padding: "1rem" }}>{r.Not_Casted}</td>
                            </tr>
                            {expandedWard === wardKey && (
                              <tr>
                                <td colSpan={allParties.length + 4} style={{ padding: "1.5rem", background: "rgba(0, 0, 0, 0.3)" }}>
                                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-around", gap: "1.5rem" }}>
                                    <div style={{ flex: "1 1 300px", minWidth: "300px" }}>
                                      <h4 style={{ textAlign: "center", color: "rgba(255, 255, 255, 0.9)", marginBottom: "1rem" }}>Pie Chart</h4>
                                      <ReactECharts
                                        option={{
                                          tooltip: { trigger: 'item' },
                                          series: [{
                                            type: 'pie',
                                            radius: ['40%', '70%'],
                                            data: allParties.map((p, i) => ({ value: r[p], name: p, itemStyle: { color: partyColors[i] } })),
                                            emphasis: { scale: true, scaleSize: 10 }
                                          }]
                                        }}
                                        style={{ height: "250px" }}
                                      />
                                    </div>
                                    <div style={{ flex: "1 1 300px", minWidth: "300px" }}>
                                      <h4 style={{ textAlign: "center", color: "rgba(255, 255, 255, 0.9)", marginBottom: "1rem" }}>Bar Chart</h4>
                                      <ReactECharts
                                        option={{
                                          xAxis: { type: "category", data: allParties },
                                          yAxis: { type: "value" },
                                          series: [{ data: allParties.map((p, i) => ({ value: r[p], itemStyle: { color: partyColors[i] } })), type: "bar" }],
                                          tooltip: { trigger: "axis" }
                                        }}
                                        style={{ height: "250px" }}
                                      />
                                    </div>
                                  </div>
                                </td>
                              </tr>
                            )}
                          </React.Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Third Table (Vote Stats) */}
          {view === "third" && voteStats.length > 0 && (
            <div style={{ maxWidth: "99%", margin: "0 auto" }}>
              <button
                onClick={() => setView("first")}
                style={{ 
                  marginBottom: "1rem", 
                  padding: "0.8rem 1.0rem", 
                  background: "rgba(255, 255, 255, 0.1)",
                  backdropFilter: "blur(10px)",
                  color: "#fff", 
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  borderRadius: "10px",
                  cursor: "pointer",
                  transition: "all 0.3s ease"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
                  e.currentTarget.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                  e.currentTarget.style.transform = "translateY(0)";
                }}
              >
                ← Back to Results
              </button>
              
              <div style={{
                background: "rgba(15, 15, 35, 0.8)",
                backdropFilter: "blur(20px)",
                borderRadius: "20px",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                overflow: "hidden",
                boxShadow: "0 10px 40px rgba(0, 0, 0, 0.3)"
              }}>
                <h3 style={{ 
                  padding: "1.0rem", 
                  margin: 0,
                  background: "linear-gradient(135deg, rgba(0, 255, 179, 0.1), rgba(0, 179, 255, 0.1))",
                  borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
                  color: "#00ffb3"
                }}>
                  Voter Statistics
                </h3>
                
                <div style={{ overflowX: "auto", maxHeight: "70vh", overflowY: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse" }}>
                    <thead style={{ 
                      background: "rgba(0, 255, 179, 0.1)",
                      position: "sticky", 
                      top: 0, 
                      zIndex: 1 
                    }}>
                      <tr>
                        <th style={{ padding: "1rem", borderBottom: "1px solid rgba(255, 255, 255, 0.1)", textAlign: "left", fontWeight: "600" }}>Constituency</th>
                        <th style={{ padding: "1rem", borderBottom: "1px solid rgba(255, 255, 255, 0.1)", textAlign: "left", fontWeight: "600" }}>Assembly</th>
                        <th style={{ padding: "1rem", borderBottom: "1px solid rgba(255, 255, 255, 0.1)", textAlign: "left", fontWeight: "600" }}>Ward No</th>
                        <th style={{ padding: "1rem", borderBottom: "1px solid rgba(255, 255, 255, 0.1)", textAlign: "center", fontWeight: "600" }}>Total Voter</th>
                        <th style={{ padding: "1rem", borderBottom: "1px solid rgba(255, 255, 255, 0.1)", textAlign: "center", fontWeight: "600" }}>Male Voter</th>
                        <th style={{ padding: "1rem", borderBottom: "1px solid rgba(255, 255, 255, 0.1)", textAlign: "center", fontWeight: "600" }}>Female Voter</th>
                        <th style={{ padding: "1rem", borderBottom: "1px solid rgba(255, 255, 255, 0.1)", textAlign: "center", fontWeight: "600" }}>Polled Vote</th>
                        <th style={{ padding: "1rem", borderBottom: "1px solid rgba(255, 255, 255, 0.1)", textAlign: "center", fontWeight: "600" }}>Male Polled</th>
                        <th style={{ padding: "1rem", borderBottom: "1px solid rgba(255, 255, 255, 0.1)", textAlign: "center", fontWeight: "600" }}>Female Polled</th>
                        <th style={{ padding: "1rem", borderBottom: "1px solid rgba(255, 255, 255, 0.1)", textAlign: "center", fontWeight: "600" }}>% of Vote</th>
                        <th style={{ padding: "1rem", borderBottom: "1px solid rgba(255, 255, 255, 0.1)", textAlign: "center", fontWeight: "600" }}>NOTA</th>
                      </tr>
                    </thead>
                    <tbody>
                      {voteStats.map((v, idx) => (
                        <tr key={idx} style={{ 
                          textAlign: "center", 
                          backgroundColor: idx % 2 === 0 ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0.02)",
                          color: "rgba(255, 255, 255, 0.9)",
                          transition: "all 0.3s ease"
                        }}>
                          <td style={{ textAlign: "left", padding: "1rem" }}>{v.constituency}</td>
                          <td style={{ textAlign: "left", padding: "1rem" }}>{v.assembly}</td>
                          <td style={{ textAlign: "left", padding: "1rem" }}>{v.ward_no}</td>
                          <td style={{ padding: "1rem" }}>{v.total_voter}</td>
                          <td style={{ padding: "1rem" }}>{v.male_voter}</td>
                          <td style={{ padding: "1rem" }}>{v.female_voter}</td>
                          <td style={{ padding: "1rem" }}>{v.polled_vote}</td>
                          <td style={{ padding: "1rem" }}>{v.male_polled}</td>
                          <td style={{ padding: "1rem" }}>{v.female_polled}</td>
                          <td style={{ padding: "1rem" }}>{v.vote_percentage}</td>
                          <td style={{ padding: "1rem" }}>{v.nota}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </>
      )}

      {/* Glassmorphism Modal (Form) */}
      {showDownloadForm && (
        <div style={glassOverlayStyle} onMouseDown={handleCloseDownloadForm}>
          <div style={glassModalStyle} onMouseDown={(e) => e.stopPropagation()}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
              <h3 style={{ margin: 0, color: "#00ffb3", fontSize: "1.5rem" }}>Download Results</h3>
              <button
                onClick={handleCloseDownloadForm}
                style={{ 
                  background: "transparent", 
                  border: "none", 
                  color: "#fff", 
                  fontSize: "1.5rem", 
                  cursor: "pointer",
                  padding: "0.5rem",
                  borderRadius: "50%",
                  transition: "all 0.3s ease"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                }}
                aria-label="close"
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSubmitDownloadForm}>
              <label style={{ display: "block", fontSize: "0.9rem", color: "rgba(255, 255, 255, 0.8)", marginBottom: "0.5rem" }}>Constituency Number</label>
              <input
                value={formData.constituency}
                onChange={(e) => setFormData((s) => ({ ...s, constituency: e.target.value }))}
                placeholder="e.g., 101"
                inputMode="numeric"
                style={{ 
                  width: "100%", 
                  padding: "0.8rem 1rem", 
                  borderRadius: "10px", 
                  border: "1px solid rgba(255, 255, 255, 0.2)", 
                  marginBottom: "1rem", 
                  background: "rgba(255, 255, 255, 0.05)", 
                  color: "#fff",
                  fontSize: "1rem",
                  transition: "all 0.3s ease"
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#00ffb3";
                  e.target.style.background = "rgba(255, 255, 255, 0.1)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "rgba(255, 255, 255, 0.2)";
                  e.target.style.background = "rgba(255, 255, 255, 0.05)";
                }}
              />

              <label style={{ display: "block", fontSize: "0.9rem", color: "rgba(255, 255, 255, 0.8)", marginBottom: "0.5rem" }}>Assembly Number</label>
              <input
                value={formData.assembly}
                onChange={(e) => setFormData((s) => ({ ...s, assembly: e.target.value }))}
                placeholder="e.g., 7"
                inputMode="numeric"
                style={{ 
                  width: "100%", 
                  padding: "0.8rem 1rem", 
                  borderRadius: "10px", 
                  border: "1px solid rgba(255, 255, 255, 0.2)", 
                  marginBottom: "1.5rem", 
                  background: "rgba(255, 255, 255, 0.05)", 
                  color: "#fff",
                  fontSize: "1rem",
                  transition: "all 0.3s ease"
                }}
                onFocus={(e) => {
                  e.target.style.borderColor = "#00ffb3";
                  e.target.style.background = "rgba(255, 255, 255, 0.1)";
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = "rgba(255, 255, 255, 0.2)";
                  e.target.style.background = "rgba(255, 255, 255, 0.05)";
                }}
              />

              {csvError && <div style={{ color: "#ff6b6b", marginBottom: "1rem", fontSize: "0.9rem" }}>{csvError}</div>}

              <div style={{ display: "flex", gap: "1rem", justifyContent: "flex-end" }}>
                <button
                  type="button"
                  onClick={handleCloseDownloadForm}
                  style={{ 
                    padding: "0.8rem 1.5rem", 
                    borderRadius: "10px", 
                    border: "1px solid rgba(255, 255, 255, 0.2)", 
                    background: "rgba(255, 255, 255, 0.1)", 
                    color: "#fff",
                    cursor: "pointer",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  style={{ 
                    padding: "0.8rem 1.5rem", 
                    borderRadius: "10px", 
                    border: "none", 
                    background: "linear-gradient(135deg, #00ffb3 0%, #00b3ff 100%)", 
                    color: "#0a0a1a", 
                    fontWeight: 700,
                    cursor: "pointer",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = "translateY(-2px)";
                    e.currentTarget.style.boxShadow = "0 8px 20px rgba(0, 179, 255, 0.3)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = "translateY(0)";
                    e.currentTarget.style.boxShadow = "none";
                  }}
                >
                  Generate CSV
                </button>
              </div>
            </form>

            <div style={{ marginTop: "1rem", fontSize: "0.8rem", color: "rgba(255, 255, 255, 0.6)" }}>
              The CSV will contain two stacked tables (Ward Wise Report, then Voter Statistics).
            </div>
          </div>
        </div>
      )}

      {/* Animated Download Popup */}
      {showDownloadPopup && (
        <div style={animatedPopupStyle} role="dialog" aria-modal="true">
          <div style={{ flex: "1 1 auto" }}>
            <div style={{ fontSize: "1.2rem", fontWeight: 800, marginBottom: "0.5rem", color: "#00ffb3" }}>Download CSV</div>
            <div style={{ fontSize: "0.9rem", color: "rgba(255, 255, 255, 0.85)", marginBottom: "0.5rem" }}>
              File ready: <strong>{csvFileName}</strong>
            </div>
            <div style={{ fontSize: "0.8rem", color: "rgba(255, 255, 255, 0.7)" }}>
              Click the button to download. The file will be saved to your browser's Downloads folder.
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", alignItems: "center" }}>
            <button
              onClick={triggerDownload}
              style={{ 
                ...downloadButtonStyle, 
                width: "140px", 
                animation: "pulse 2s infinite",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              Download CSV
            </button>

            <button
              onClick={() => {
                setShowDownloadPopup(false);
                setCsvContent("");
                setCsvFileName("");
              }}
              style={{ 
                background: "transparent", 
                border: "none", 
                color: "rgba(255, 255, 255, 0.7)", 
                cursor: "pointer", 
                fontSize: "0.8rem",
                transition: "all 0.3s ease"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "rgba(255, 255, 255, 0.7)";
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsPage;
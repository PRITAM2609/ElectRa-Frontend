import React, { useState, useEffect, useCallback, useMemo } from "react";
import { useParams } from "react-router-dom";
import ReactECharts from "echarts-for-react";

// Import logos
import AAP from "../assets/AAP.jpg";
import BJP from "../assets/BJP.jpg";
import BSP from "../assets/BSP.jpg";
import CPI from "../assets/CPI.jpg";
import CPIM from "../assets/CPI-M.jpg";
import INC from "../assets/INC.jpg";
import TMC from "../assets/TMC.jpg";
import NOTA from "../assets/NOTA.jpg";

// Constants
const PARTY_LOGOS = { AAP, BJP, BSP, CPI, "CPI-M": CPIM, INC, TMC, NOTA };
const ALL_PARTIES = ["AAP", "BJP", "BSP", "CPI", "CPI-M", "INC", "TMC", "NOTA"];
const PARTY_COLORS = ["#f44336", "#2196f3", "#4caf50", "#ff9800", "#9c27b0", "#03a9f4", "#795548", "#607d8b"];

const ResultShowPage = () => {
  const { year } = useParams();

  // State management
  const [results, setResults] = useState([]);
  const [winner, setWinner] = useState(null);
  const [wardReport, setWardReport] = useState([]);
  const [voteStats, setVoteStats] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [view, setView] = useState("first");
  const [showCharts, setShowCharts] = useState(false);
  const [expandedWard, setExpandedWard] = useState(null);
  const [showDownloadForm, setShowDownloadForm] = useState(false);
  const [formData, setFormData] = useState({ constituency: "", assembly: "" });
  const [csvContent, setCsvContent] = useState("");
  const [csvFileName, setCsvFileName] = useState("");
  const [csvError, setCsvError] = useState("");
  const [showDownloadPopup, setShowDownloadPopup] = useState(false);
  
  // Styles
  const styles = {
    glassOverlay: { 
      position: "fixed", 
      inset: 0, 
      background: "rgba(0,0,0,0.6)", 
      backdropFilter: "blur(10px)", 
      display: "flex", 
      justifyContent: "center", 
      alignItems: "center", 
      zIndex: 1000 
    },
    glassModal: { 
      background: "rgba(15,15,35,0.95)", 
      backdropFilter: "blur(20px)", 
      borderRadius: "20px", 
      padding: "2rem", 
      width: "350px", 
      maxWidth: "90%",
      border: "1px solid rgba(255,255,255,0.1)",
      boxShadow: "0 20px 40px rgba(0,0,0,0.3)"
    },
    animatedPopup: {
      position: "fixed",
      top: "1rem",
      right: "1rem",
      background: "rgba(15, 15, 35, 0.95)",
      backdropFilter: "blur(20px)",
      borderRadius: "15px",
      padding: "1.2rem 1.5rem",
      border: "1px solid rgba(0, 255, 179, 0.3)",
      boxShadow: "0 10px 30px rgba(0, 0, 0, 0.4)",
      display: "flex",
      gap: "1rem",
      alignItems: "center",
      zIndex: 1001,
      animation: "slideIn 0.3s ease-out"
    },
    gradientButton: {
      padding: "0.8rem 1.5rem", 
      borderRadius: "10px", 
      border: "none", 
      background: "linear-gradient(135deg, #00ffb3 0%, #00b3ff 100%)", 
      color: "#0a0a1a", 
      fontWeight: 700, 
      cursor: "pointer",
      transition: "all 0.3s ease"
    }
  };

  // CSS animations
  const cssStyles = `
    @keyframes slideIn {
      from { transform: translateX(100%); opacity: 0; }
      to { transform: translateX(0); opacity: 1; }
    }
    @keyframes fadeIn {
      from { opacity: 0; transform: translateY(-10px); }
      to { opacity: 1; transform: translateY(0); }
    }
    @keyframes pulse {
      0% { box-shadow: 0 0 0 0 rgba(0, 179, 255, 0.4); }
      70% { boxShadow: 0 0 0 10px rgba(0, 179, 255, 0); }
      100% { boxShadow: 0 0 0 0 rgba(0, 179, 255, 0); }
    }
    ::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    ::-webkit-scrollbar-track {
      background: rgba(255, 255, 255, 0.05);
      border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb {
      background: rgba(0, 255, 179, 0.3);
      border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: rgba(0, 255, 179, 0.5);
    }
  `;

  // Helper function to get party value from ward data
  const getPartyValue = useCallback((wardData, partyName) => {
    if (!wardData) return 0;
    
    // Try different possible keys
    const possibleKeys = [
      partyName,
      partyName.toLowerCase(),
      partyName.toUpperCase(),
      partyName.replace("-", ""), // Remove dash for CPI-M
      partyName.replace("-", "_"), // Replace dash with underscore
    ];
    
    for (const key of possibleKeys) {
      if (wardData[key] !== undefined && wardData[key] !== null) {
        return Number(wardData[key]) || 0;
      }
    }
    
    // Also try to find any key that contains the party name
    for (const key in wardData) {
      if (key.toLowerCase().includes(partyName.toLowerCase())) {
        return Number(wardData[key]) || 0;
      }
    }
    
    return 0;
  }, []);

  // Get Not Casted value from ward data
  const getNotCastedValue = useCallback((wardData) => {
    if (!wardData) return 0;
    
    const possibleKeys = [
      "Not_Casted",
      "NotCasted",
      "not_casted",
      "notcasted",
      "NOTA",
      "nota"
    ];
    
    for (const key of possibleKeys) {
      if (wardData[key] !== undefined && wardData[key] !== null) {
        return Number(wardData[key]) || 0;
      }
    }
    
    return 0;
  }, []);

  // Fetch data
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError("");
      
      try {
        const response = await fetch(
          `http://localhost/E-Voting(All)/EVotingPHP/getResults.php?year=${year}`
        );
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        console.log("Fetched data:", data); // Debug log
        
        if (data.success) {
          setResults(data.results || []);
          setWardReport(data.ward_data || []);
          setVoteStats(data.vote_stats || []);
          
          // Debug: Check first ward data structure
          if (data.ward_data && data.ward_data.length > 0) {
            console.log("First ward data:", data.ward_data[0]);
            console.log("Available keys in first ward:", Object.keys(data.ward_data[0]));
          }

          // Determine winner
          if (data.results?.length > 0) {
            const winnerObj = data.results.reduce((prev, curr) =>
              Number(curr.votes) > Number(prev.votes) ? curr : prev
            );
            
            setWinner({
              party_name: winnerObj.party_name,
              full_name: winnerObj.full_name || winnerObj.party_name,
              votes: winnerObj.votes,
              logo: PARTY_LOGOS[winnerObj.party_name] || null
            });
          } else {
            setWinner(null);
          }
        } else {
          setError(data.message || "Failed to fetch data");
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Failed to fetch data. Please check your connection.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [year]);

  // Toggle ward expansion with optimization
  const toggleWard = useCallback((wardKey) => {
    setExpandedWard(prev => prev === wardKey ? null : wardKey);
  }, []);

  // Download handlers
  const handleOpenDownloadForm = () => {
    setShowDownloadForm(true);
    setCsvError("");
  };

  const handleCloseDownloadForm = () => {
    setShowDownloadForm(false);
    setCsvError("");
    setFormData({ constituency: "", assembly: "" });
  };

  const buildCSV = useCallback((constituencyNum, assemblyNum) => {
    const wardHeaders = ["Constituency", "Assembly", "Ward No", ...ALL_PARTIES, "Not Casted"];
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

    // Filter ward report
    const filteredWard = wardReport.filter((r) => {
      const rc = Number(r.constituency);
      const ra = Number(r.assembly);
      return rc === constituencyNum && ra === assemblyNum;
    });

    // Filter vote stats
    const filteredVoter = voteStats.filter((v) => {
      const vc = Number(v.constituency);
      const va = Number(v.assembly);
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
        ...ALL_PARTIES.map((p) => `"${getPartyValue(r, p)}"`),
        `"${getNotCastedValue(r)}"`,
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
  }, [wardReport, voteStats, getPartyValue, getNotCastedValue]);

  const safeToNumber = (val) => {
    if (val === null || val === undefined) return NaN;
    if (typeof val === "number") return Number(val);
    const trimmed = String(val).trim();
    if (trimmed === "") return NaN;
    return Number(trimmed);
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

  const triggerDownload = useCallback(() => {
    try {
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", csvFileName);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("Download error:", err);
      setCsvError("Failed to download file");
    } finally {
      setShowDownloadPopup(false);
    }
  }, [csvContent, csvFileName]);

  // Get chart data for expanded ward
  const getWardChartData = useCallback((wardData) => {
    if (!wardData) return { pieData: [], barData: [] };
    
    const pieData = ALL_PARTIES.map((party, i) => ({
      value: getPartyValue(wardData, party),
      name: party,
      itemStyle: { color: PARTY_COLORS[i] }
    }));
    
    const barData = ALL_PARTIES.map((party, i) => ({
      value: getPartyValue(wardData, party),
      itemStyle: { color: PARTY_COLORS[i] }
    }));
    
    return { pieData, barData };
  }, [getPartyValue]);

  // Get total votes for a ward
  const getWardTotalVotes = useCallback((wardData) => {
    let total = 0;
    ALL_PARTIES.forEach(party => {
      total += getPartyValue(wardData, party);
    });
    return total;
  }, [getPartyValue]);

  // Render loading state
  if (loading) {
    return (
      <div style={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        minHeight: "100vh",
        background: "#0a0a1a",
        color: "#fff"
      }}>
        Loading results for {year}...
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <div style={{ 
        display: "flex", 
        flexDirection: "column",
        justifyContent: "center", 
        alignItems: "center", 
        minHeight: "100vh",
        background: "#0a0a1a",
        color: "#ff6b6b",
        textAlign: "center",
        padding: "2rem"
      }}>
        <h2>Error Loading Results</h2>
        <p>{error}</p>
        <button
          onClick={() => window.location.reload()}
          style={styles.gradientButton}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ 
      padding: "2rem", 
      fontFamily: "'Segoe UI', sans-serif", 
      background: "#0a0a1a", 
      minHeight: "100vh", 
      color: "#fff" 
    }}>
      <style>{cssStyles}</style>
      
      {/* Winner Card */}
      {winner && (
        <div style={{ 
          maxWidth: "1000px", 
          margin: "0 auto 2rem auto", 
          background: "rgba(15,15,35,0.8)", 
          backdropFilter: "blur(20px)", 
          padding: "1.5rem 2rem", 
          borderRadius: "20px", 
          border: "1px solid rgba(255,255,255,0.1)", 
          display: "flex", 
          alignItems: "center", 
          justifyContent: "center", 
          gap: "1.5rem", 
          boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
          animation: "fadeIn 0.5s ease-out"
        }}>
          <img 
            src={winner.logo} 
            alt={winner.party_name} 
            style={{ 
              width: "80px", 
              height: "80px", 
              borderRadius: "12px", 
              objectFit: "contain", 
              border: "2px solid rgba(255,255,255,0.1)" 
            }} 
          />
          <div>
            <h2 style={{ 
              color: "#00ffb3", 
              marginBottom: "0.5rem", 
              fontSize: "1.5rem", 
              fontWeight: "700" 
            }}>
              Winner: <strong>{winner.full_name} ({winner.party_name})</strong>
            </h2>
            <p style={{ 
              fontSize: "1.1rem", 
              fontWeight: "600", 
              color: "rgba(255,255,255,0.9)" 
            }}>
              Total Votes: {winner.votes.toLocaleString()}
            </p>
          </div>
        </div>
      )}

      {/* First Table - Main Results */}
      {view === "first" && (
        <div style={{ 
          maxWidth: "1000px", 
          margin: "0 auto", 
          position: "relative", 
          background: "rgba(15,15,35,0.8)", 
          backdropFilter: "blur(20px)", 
          borderRadius: "20px", 
          border: "1px solid rgba(255,255,255,0.1)", 
          overflow: "hidden",
          animation: "fadeIn 0.5s ease-out"
        }}>
          <table style={{ width: "100%", borderCollapse: "collapse" }}>
            <thead>
              <tr style={{ 
                background: "linear-gradient(135deg, rgba(0,255,179,0.2), rgba(0,179,255,0.2))" 
              }}>
                <th style={{ 
                  padding: "1rem", 
                  border: "1px solid rgba(255,255,255,0.1)", 
                  fontWeight: "600",
                  textAlign: "left"
                }}>Logo</th>
                <th style={{ 
                  padding: "1rem", 
                  border: "1px solid rgba(255,255,255,0.1)", 
                  fontWeight: "600",
                  textAlign: "left"
                }}>Party / Candidate</th>
                <th style={{ 
                  padding: "1rem", 
                  border: "1px solid rgba(255,255,255,0.1)", 
                  fontWeight: "600",
                  textAlign: "left"
                }}>Total Votes</th>
              </tr>
            </thead>
            <tbody>
              {results.map((row, index) => (
                <tr 
                  key={row.party_name} 
                  style={{ 
                    backgroundColor: index % 2 === 0 ? "rgba(255,255,255,0.05)" : "rgba(255,255,255,0.02)",
                    transition: "background-color 0.3s ease"
                  }}
                >
                  <td style={{ padding: "1rem" }}>
                    <img 
                      src={PARTY_LOGOS[row.party_name]} 
                      alt={row.party_name} 
                      style={{ 
                        width: "50px", 
                        height: "50px", 
                        borderRadius: "8px", 
                        objectFit: "contain" 
                      }} 
                    />
                  </td>
                  <td style={{ 
                    padding: "1rem", 
                    fontWeight: "600", 
                    color: "rgba(255,255,255,0.9)" 
                  }}>
                    {row.full_name || row.party_name} ({row.party_name})
                  </td>
                  <td style={{ 
                    padding: "1rem", 
                    fontWeight: "600", 
                    color: "rgba(255,255,255,0.9)" 
                  }}>
                    {row.votes.toLocaleString()}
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
              background: "rgba(255,255,255,0.1)", 
              backdropFilter: "blur(10px)", 
              color: "#fff", 
              border: "1px solid rgba(255,255,255,0.2)", 
              borderRadius: "50%", 
              width: "40px", 
              height: "40px", 
              fontSize: "1.2rem", 
              cursor: "pointer",
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.2)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.1)";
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
              background: "rgba(0,0,0,0.2)", 
              borderTop: "1px solid rgba(255,255,255,0.1)" 
            }}>
              <div style={{ flex: "1 1 300px", minWidth: "300px" }}>
                <h4 style={{ 
                  textAlign: "center", 
                  color: "rgba(255,255,255,0.9)", 
                  marginBottom: "1rem" 
                }}>
                  Vote Distribution
                </h4>
                <ReactECharts
                  option={{
                    tooltip: { 
                      trigger: 'item',
                      formatter: '{a} <br/>{b}: {c} ({d}%)'
                    },
                    legend: {
                      top: '5%',
                      left: 'center',
                      textStyle: { color: '#fff' }
                    },
                    series: [{
                      name: 'Votes',
                      type: 'pie',
                      radius: ['40%', '70%'],
                      avoidLabelOverlap: false,
                      itemStyle: {
                        borderRadius: 10,
                        borderColor: '#0a0a1a',
                        borderWidth: 2
                      },
                      label: {
                        show: false,
                        position: 'center'
                      },
                      emphasis: {
                        label: {
                          show: true,
                          fontSize: '16',
                          fontWeight: 'bold',
                          color: '#fff'
                        }
                      },
                      labelLine: {
                        show: false
                      },
                      data: results.map((r, i) => ({ 
                        value: r.votes, 
                        name: r.party_name, 
                        itemStyle: { color: PARTY_COLORS[i] } 
                      }))
                    }]
                  }}
                  style={{ height: "300px" }}
                />
              </div>
              <div style={{ flex: "1 1 300px", minWidth: "300px" }}>
                <h4 style={{ 
                  textAlign: "center", 
                  color: "rgba(255,255,255,0.9)", 
                  marginBottom: "1rem" 
                }}>
                  Vote Comparison
                </h4>
                <ReactECharts
                  option={{
                    tooltip: {
                      trigger: 'axis',
                      axisPointer: { type: 'shadow' }
                    },
                    xAxis: {
                      type: "category",
                      data: results.map(r => r.party_name),
                      axisLabel: { 
                        color: '#fff',
                        rotate: 45
                      }
                    },
                    yAxis: {
                      type: "value",
                      axisLabel: { color: '#fff' }
                    },
                    series: [{
                      name: 'Votes',
                      data: results.map((r, i) => ({ 
                        value: r.votes, 
                        itemStyle: { color: PARTY_COLORS[i] } 
                      })),
                      type: "bar",
                      showBackground: true,
                      backgroundStyle: {
                        color: 'rgba(255, 255, 255, 0.1)'
                      }
                    }]
                  }}
                  style={{ height: "300px" }}
                />
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div style={{ 
            padding: "1.5rem", 
            display: "flex", 
            flexWrap: "wrap",
            justifyContent: "center", 
            gap: "1rem", 
            alignItems: "center",
            background: "rgba(0, 0, 0, 0.2)",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)"
          }}>
            <button 
              onClick={() => setView("second")} 
              style={{ 
                ...styles.gradientButton,
                minWidth: "200px"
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
                ...styles.gradientButton,
                background: "linear-gradient(135deg, #00b3ff 0%, #0099ff 100%)",
                minWidth: "200px"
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
              Vote Statistics
            </button>
            <button
              onClick={handleOpenDownloadForm}
              style={{
                ...styles.gradientButton,
                background: "linear-gradient(135deg, #b08cff 0%, #7f7fff 100%)",
                minWidth: "200px"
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

      {/* Second Table - Ward Wise Report */}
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
            boxShadow: "0 10px 40px rgba(0, 0, 0, 0.3)",
            animation: "fadeIn 0.5s ease-out"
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
            
            <div style={{ 
              overflowX: "auto", 
              maxHeight: "70vh", 
              overflowY: "auto",
              position: "relative"
            }}>
              <table style={{ width: "100%", borderCollapse: "collapse", minWidth: "1200px" }}>
                <thead style={{ 
                  background: "rgba(0, 255, 179, 0.1)",
                  position: "sticky", 
                  top: 0, 
                  zIndex: 1 
                }}>
                  <tr>
                    <th style={{ 
                      padding: "1rem", 
                      border: "1px solid rgba(255, 255, 255, 0.1)", 
                      fontWeight: "600", 
                      minWidth: "100px"
                    }}>
                      Constituency
                    </th>
                    <th style={{ 
                      padding: "1rem", 
                      border: "1px solid rgba(255, 255, 255, 0.1)", 
                      fontWeight: "600",
                      minWidth: "100px"
                    }}>
                      Assembly
                    </th>
                    <th style={{ 
                      padding: "1rem", 
                      border: "1px solid rgba(255, 255, 255, 0.1)", 
                      fontWeight: "600",
                      minWidth: "100px"
                    }}>
                      Ward No
                    </th>
                    {ALL_PARTIES.map(p => (
                      <th key={p} style={{ 
                        padding: "1rem", 
                        border: "1px solid rgba(255, 255, 255, 0.1)", 
                        fontWeight: "600",
                        minWidth: "100px"
                      }}>
                        {p}
                      </th>
                    ))}
                    <th style={{ 
                      padding: "1rem", 
                      border: "1px solid rgba(255, 255, 255, 0.1)", 
                      fontWeight: "600",
                      minWidth: "120px"
                    }}>
                      Not Casted
                    </th>
                    <th style={{ 
                      padding: "1rem", 
                      border: "1px solid rgba(255, 255, 255, 0.1)", 
                      fontWeight: "600",
                      minWidth: "120px"
                    }}>
                      Total Votes
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {wardReport.map((wardData, idx) => {
                    const wardKey = `${wardData.constituency}-${wardData.assembly}-${wardData.ward_no}`;
                    const { pieData, barData } = getWardChartData(wardData);
                    const notCastedValue = getNotCastedValue(wardData);
                    const totalVotes = getWardTotalVotes(wardData);
                    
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
                            e.currentTarget.style.transform = "translateY(-2px)";
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = idx % 2 === 0 ? "rgba(255, 255, 255, 0.05)" : "rgba(255, 255, 255, 0.02)";
                            e.currentTarget.style.transform = "translateY(0)";
                          }}
                        >
                          <td style={{ padding: "1rem", fontWeight: "600" }}>
                            {wardData.constituency}
                          </td>
                          <td style={{ padding: "1rem", fontWeight: "600" }}>
                            {wardData.assembly}
                          </td>
                          <td style={{ padding: "1rem", fontWeight: "600" }}>
                            {wardData.ward_no}
                          </td>
                          {ALL_PARTIES.map(p => (
                            <td key={p} style={{ padding: "1rem", fontWeight: "600" }}>
                              {getPartyValue(wardData, p).toLocaleString()}
                            </td>
                          ))}
                          <td style={{ padding: "1rem", fontWeight: "600", color: "#ff6b6b" }}>
                            {notCastedValue.toLocaleString()}
                          </td>
                          <td style={{ padding: "1rem", fontWeight: "600", color: "#00ffb3" }}>
                            {totalVotes.toLocaleString()}
                          </td>
                        </tr>
                        {expandedWard === wardKey && (
                          <tr>
                            <td colSpan={ALL_PARTIES.length + 5} style={{ 
                              padding: "1.5rem", 
                              background: "rgba(0, 0, 0, 0.3)",
                              borderBottom: "2px solid rgba(0, 255, 179, 0.3)"
                            }}>
                              <div style={{ 
                                display: "flex", 
                                flexWrap: "wrap", 
                                justifyContent: "space-around", 
                                gap: "1.5rem",
                                animation: "fadeIn 0.5s ease-out"
                              }}>
                                <div style={{ flex: "1 1 300px", minWidth: "300px" }}>
                                  <h4 style={{ 
                                    textAlign: "center", 
                                    color: "#00ffb3", 
                                    marginBottom: "1rem",
                                    fontSize: "1.2rem"
                                  }}>
                                    Ward {wardData.ward_no} - Vote Distribution
                                    <div style={{ 
                                      fontSize: "0.9rem", 
                                      color: "rgba(255, 255, 255, 0.7)",
                                      marginTop: "0.5rem"
                                    }}>
                                      Constituency: {wardData.constituency}, Assembly: {wardData.assembly}
                                    </div>
                                  </h4>
                                  <ReactECharts
                                    option={{
                                      tooltip: { 
                                        trigger: 'item',
                                        formatter: '{b}: {c} votes ({d}%)'
                                      },
                                      legend: {
                                        top: 'bottom',
                                        textStyle: { color: '#fff' }
                                      },
                                      series: [{
                                        type: 'pie',
                                        radius: ['40%', '70%'],
                                        data: pieData,
                                        emphasis: { 
                                          scale: true, 
                                          scaleSize: 10 
                                        },
                                        label: {
                                          color: '#fff',
                                          formatter: '{b}: {c}'
                                        }
                                      }]
                                    }}
                                    style={{ height: "300px" }}
                                  />
                                </div>
                                <div style={{ flex: "1 1 300px", minWidth: "300px" }}>
                                  <h4 style={{ 
                                    textAlign: "center", 
                                    color: "#00ffb3", 
                                    marginBottom: "1rem",
                                    fontSize: "1.2rem"
                                  }}>
                                    Ward {wardData.ward_no} - Vote Comparison
                                    <div style={{ 
                                      fontSize: "0.9rem", 
                                      color: "rgba(255, 255, 255, 0.7)",
                                      marginTop: "0.5rem"
                                    }}>
                                      Total Votes: {totalVotes.toLocaleString()}
                                    </div>
                                  </h4>
                                  <ReactECharts
                                    option={{
                                      tooltip: {
                                        trigger: 'axis',
                                        axisPointer: { type: 'shadow' },
                                        formatter: '{b}: {c} votes'
                                      },
                                      xAxis: { 
                                        type: "category", 
                                        data: ALL_PARTIES,
                                        axisLabel: { 
                                          color: '#fff',
                                          rotate: 45,
                                          fontSize: 12
                                        }
                                      },
                                      yAxis: { 
                                        type: "value",
                                        axisLabel: { color: '#fff' },
                                        name: 'Votes',
                                        nameTextStyle: { color: '#fff' }
                                      },
                                      grid: {
                                        left: '10%',
                                        right: '5%',
                                        bottom: '20%',
                                        containLabel: true
                                      },
                                      series: [{ 
                                        name: 'Votes',
                                        data: barData, 
                                        type: "bar",
                                        showBackground: true,
                                        backgroundStyle: {
                                          color: 'rgba(255, 255, 255, 0.1)'
                                        },
                                        itemStyle: {
                                          borderRadius: [5, 5, 0, 0]
                                        }
                                      }]
                                    }}
                                    style={{ height: "300px" }}
                                  />
                                </div>
                              </div>
                              <div style={{ 
                                textAlign: "center", 
                                marginTop: "1rem",
                                paddingTop: "1rem",
                                borderTop: "1px solid rgba(255, 255, 255, 0.1)"
                              }}>
                                <button
                                  onClick={() => toggleWard(wardKey)}
                                  style={{ 
                                    padding: "0.6rem 1.2rem", 
                                    background: "rgba(255, 255, 255, 0.1)", 
                                    color: "#fff", 
                                    border: "1px solid rgba(255, 255, 255, 0.2)", 
                                    borderRadius: "8px", 
                                    cursor: "pointer",
                                    transition: "all 0.3s ease",
                                    fontSize: "0.9rem"
                                  }}
                                  onMouseEnter={(e) => {
                                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.15)";
                                  }}
                                  onMouseLeave={(e) => {
                                    e.currentTarget.style.background = "rgba(255, 255, 255, 0.1)";
                                  }}
                                >
                                  Close Charts
                                </button>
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
            
            {/* Summary Statistics */}
            <div style={{ 
              padding: "1.5rem", 
              background: "rgba(0, 0, 0, 0.2)",
              borderTop: "1px solid rgba(255, 255, 255, 0.1)"
            }}>
              <h4 style={{ 
                color: "#00ffb3", 
                marginBottom: "1rem",
                textAlign: "center"
              }}>
                Summary Statistics
              </h4>
              <div style={{ 
                display: "grid", 
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", 
                gap: "1rem",
                textAlign: "center"
              }}>
                <div style={{ 
                  background: "rgba(255, 255, 255, 0.05)", 
                  padding: "1rem", 
                  borderRadius: "10px"
                }}>
                  <div style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "0.9rem" }}>Total Wards</div>
                  <div style={{ color: "#00ffb3", fontSize: "1.5rem", fontWeight: "700" }}>
                    {wardReport.length}
                  </div>
                </div>
                <div style={{ 
                  background: "rgba(255, 255, 255, 0.05)", 
                  padding: "1rem", 
                  borderRadius: "10px"
                }}>
                  <div style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "0.9rem" }}>Total Not Casted</div>
                  <div style={{ color: "#ff6b6b", fontSize: "1.5rem", fontWeight: "700" }}>
                    {wardReport.reduce((sum, ward) => sum + getNotCastedValue(ward), 0).toLocaleString()}
                  </div>
                </div>
                <div style={{ 
                  background: "rgba(255, 255, 255, 0.05)", 
                  padding: "1rem", 
                  borderRadius: "10px"
                }}>
                  <div style={{ color: "rgba(255, 255, 255, 0.7)", fontSize: "0.9rem" }}>Average Votes/Ward</div>
                  <div style={{ color: "#00b3ff", fontSize: "1.5rem", fontWeight: "700" }}>
                    {Math.round(wardReport.reduce((sum, ward) => sum + getWardTotalVotes(ward), 0) / wardReport.length).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Third Table - Vote Statistics */}
      {view === "third" && voteStats.length > 0 && (
        <div style={{ maxWidth: "99%", margin: "0 auto", animation: "fadeIn 0.5s ease-out" }}>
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
                    {[
                      "Constituency", "Assembly", "Ward No", "Total Voter", "Male Voter", 
                      "Female Voter", "Polled Vote", "Male Polled", "Female Polled", 
                      "% of Vote", "NOTA"
                    ].map((header, idx) => (
                      <th 
                        key={idx} 
                        style={{ 
                          padding: "1rem", 
                          borderBottom: "1px solid rgba(255, 255, 255, 0.1)", 
                          textAlign: "center", 
                          fontWeight: "600",
                          minWidth: idx < 3 ? "120px" : "100px"
                        }}
                      >
                        {header}
                      </th>
                    ))}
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
                      <td style={{ padding: "1rem" }}>{v.constituency}</td>
                      <td style={{ padding: "1rem" }}>{v.assembly}</td>
                      <td style={{ padding: "1rem" }}>{v.ward_no}</td>
                      <td style={{ padding: "1rem" }}>{v.total_voter?.toLocaleString() || 0}</td>
                      <td style={{ padding: "1rem" }}>{v.male_voter?.toLocaleString() || 0}</td>
                      <td style={{ padding: "1rem" }}>{v.female_voter?.toLocaleString() || 0}</td>
                      <td style={{ padding: "1rem" }}>{v.polled_vote?.toLocaleString() || 0}</td>
                      <td style={{ padding: "1rem" }}>{v.male_polled?.toLocaleString() || 0}</td>
                      <td style={{ padding: "1rem" }}>{v.female_polled?.toLocaleString() || 0}</td>
                      <td style={{ padding: "1rem" }}>{v.vote_percentage || 0}%</td>
                      <td style={{ padding: "1rem" }}>{v.nota?.toLocaleString() || 0}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Download Form Modal */}
      {showDownloadForm && (
        <div style={styles.glassOverlay} onClick={handleCloseDownloadForm}>
          <div style={styles.glassModal} onClick={(e) => e.stopPropagation()}>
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
              <div style={{ marginBottom: "1.5rem" }}>
                <label style={{ display: "block", fontSize: "0.9rem", color: "rgba(255, 255, 255, 0.8)", marginBottom: "0.5rem" }}>
                  Constituency Number
                </label>
                <input
                  value={formData.constituency}
                  onChange={(e) => setFormData(prev => ({ ...prev, constituency: e.target.value }))}
                  placeholder="e.g., 101"
                  inputMode="numeric"
                  style={{ 
                    width: "100%", 
                    padding: "0.8rem 1rem", 
                    borderRadius: "10px", 
                    border: "1px solid rgba(255, 255, 255, 0.2)", 
                    background: "rgba(255, 255, 255, 0.05)", 
                    color: "#fff",
                    fontSize: "1rem",
                    transition: "all 0.3s ease",
                    boxSizing: "border-box"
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
              </div>

              <div style={{ marginBottom: "1.5rem" }}>
                <label style={{ display: "block", fontSize: "0.9rem", color: "rgba(255, 255, 255, 0.8)", marginBottom: "0.5rem" }}>
                  Assembly Number
                </label>
                <input
                  value={formData.assembly}
                  onChange={(e) => setFormData(prev => ({ ...prev, assembly: e.target.value }))}
                  placeholder="e.g., 7"
                  inputMode="numeric"
                  style={{ 
                    width: "100%", 
                    padding: "0.8rem 1rem", 
                    borderRadius: "10px", 
                    border: "1px solid rgba(255, 255, 255, 0.2)", 
                    background: "rgba(255, 255, 255, 0.05)", 
                    color: "#fff",
                    fontSize: "1rem",
                    transition: "all 0.3s ease",
                    boxSizing: "border-box"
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
              </div>

              {csvError && (
                <div style={{ 
                  color: "#ff6b6b", 
                  marginBottom: "1rem", 
                  fontSize: "0.9rem",
                  padding: "0.5rem",
                  background: "rgba(255, 107, 107, 0.1)",
                  borderRadius: "5px"
                }}>
                  {csvError}
                </div>
              )}

              <div style={{ 
                marginBottom: "1.5rem", 
                padding: "0.8rem",
                background: "rgba(255, 255, 255, 0.05)",
                borderRadius: "8px",
                fontSize: "0.9rem",
                color: "rgba(255, 255, 255, 0.7)"
              }}>
                The CSV will contain two stacked tables (Ward Wise Report, then Voter Statistics).
              </div>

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
                    ...styles.gradientButton,
                    padding: "0.8rem 1.5rem"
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
          </div>
        </div>
      )}

      {/* Download Popup */}
      {showDownloadPopup && (
        <div style={styles.animatedPopup} role="dialog" aria-modal="true">
          <div style={{ flex: "1 1 auto" }}>
            <div style={{ fontSize: "1.2rem", fontWeight: 800, marginBottom: "0.5rem", color: "#00ffb3" }}>
              Download CSV
            </div>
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
                ...styles.gradientButton, 
                width: "140px", 
                animation: "pulse 2s infinite"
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
              onClick={() => setShowDownloadPopup(false)}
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

export default ResultShowPage;
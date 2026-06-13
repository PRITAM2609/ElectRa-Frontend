import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const PollingYears = () => {
  const navigate = useNavigate();
  const [years, setYears] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [hoveredYear, setHoveredYear] = useState(null);

  useEffect(() => {
    const fetchYears = async () => {
      try {
        const response = await fetch(
          "http://localhost/E-Voting(All)/EVotingPHP/getPollingYear.php"
        );
        const data = await response.json();
        if (data.success) setYears(data.years);
        else setError("Failed to fetch years.");
      } catch (err) {
        setError("Error connecting to server.");
      } finally {
        setLoading(false);
      }
    };
    fetchYears();
  }, []);

  const handleYearSelect = (year) => {
    navigate(`/results/${year}`); // Navigate to results page
  };

  if (loading) return <div style={styles.loading}>Loading years...</div>;
  if (error) return <div style={styles.error}>{error}</div>;

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Select Polling Year</h2>
      <div style={styles.buttonContainer}>
        {years.length > 0 ? (
          years.map((yr) => (
            <button
              key={yr}
              onClick={() => handleYearSelect(yr)}
              onMouseEnter={() => setHoveredYear(yr)}
              onMouseLeave={() => setHoveredYear(null)}
              style={{
                ...styles.yearButton,
                transform: hoveredYear === yr ? "scale(1.1)" : "scale(1)",
                boxShadow:
                  hoveredYear === yr
                    ? "0 4px 15px rgba(0, 255, 179, 0.6)"
                    : "0 2px 6px rgba(0, 0, 0, 0.3)",
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
              }}
            >
              {yr}
            </button>
          ))
        ) : (
          <p>No polling years found.</p>
        )}
      </div>
    </div>
  );
};

export default PollingYears;

const styles = {
  container: {
    padding: "40px",
    textAlign: "center",
    backgroundColor: "#0d0d0d",
    minHeight: "100vh",
    color: "#00ffb3",
    fontFamily: "Arial, sans-serif",
  },
  heading: { fontSize: "30px", marginBottom: "20px" },
  buttonContainer: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    flexWrap: "wrap",
  },
  yearButton: {
    padding: "14px 22px",
    borderRadius: "10px",
    border: "1px solid #555",
    color: "#fff",
    cursor: "pointer",
    fontSize: "18px",
    background: "linear-gradient(135deg, #00ffb3, #00b3ff)",
  },
  loading: { color: "#00ffb3", fontSize: "24px", paddingTop: "60px" },
  error: { color: "red", fontSize: "22px", paddingTop: "60px" },
};

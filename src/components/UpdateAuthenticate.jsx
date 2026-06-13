import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const UpdateAuthenticate = () => {
  const navigate = useNavigate();
  const [voters, setVoters] = useState([]);
  const [selected, setSelected] = useState([]);
  const [statusMessage, setStatusMessage] = useState('');

  // Fetch all voters when page loads
  useEffect(() => {
    const fetchVoters = async () => {
      try {
        //const response = await fetch("http://localhost/get_all_voters1.php");
        const response = await fetch("http://localhost/E-Voting(All)/EVotingPHP/get_all_voters1.php");
        const data = await response.json();
        if (Array.isArray(data)) {
          setVoters(data);
        } else {
          console.error("Invalid response:", data);
        }
      } catch (err) {
        console.error("Error fetching voter data:", err);
      }
    };
    fetchVoters();
  }, []);

  const handleSelect = (voter_uid) => {
    setSelected((prev) =>
      prev.includes(voter_uid) ? prev.filter((id) => id !== voter_uid) : [...prev, voter_uid]
    );
  };

  const handleSelectAll = () => {
    if (selected.length === voters.length) {
      setSelected([]);
    } else {
      setSelected(voters.map((v) => v.voter_uid));
    }
  };

  const handleApprove = async () => {
    if (selected.length === 0) {
      alert("Please select at least one record.");
      return;
    }

    try {
      //const response = await fetch("http://localhost/approve_voters1.php", {
      const response = await fetch("http://localhost/E-Voting(All)/EVotingPHP/approve_voters1.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ voter_ids: selected }),
      });

      const result = await response.json();
      if (result.success) {
        setStatusMessage(result.message);
        setVoters((prev) => prev.filter((v) => !selected.includes(v.voter_uid)));
        setSelected([]);
      } else {
        setStatusMessage("Error: " + result.message);
      }
    } catch (err) {
      console.error("Error approving voters:", err);
      setStatusMessage("An error occurred while approving.");
    }
  };

  return (
    <div className="admin-dashboard">
      {/* Embedded CSS */}
      <style>{`
        .admin-dashboard {
          min-height: 100vh;
          padding: 2rem;
          background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
          font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #f1f1f1;
        }

        .back-btn {
          padding: 0.8rem 1.5rem;
          margin-bottom: 2rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          color: #00ffb3;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }
        .back-btn:hover {
          background: rgba(0, 255, 179, 0.1);
          border-color: rgba(0, 255, 179, 0.3);
          color: #00e6a0;
          transform: translateX(-5px);
        }

        .admin-title {
          margin-bottom: 2.5rem;
          font-size: 2.25rem;
          font-weight: 800;
          background: linear-gradient(135deg, #00ffb3 0%, #00d4ff 100%);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 0 0 30px rgba(0, 255, 179, 0.4);
          text-align: center;
        }

        .status-text {
          margin: 1.5rem 0;
          padding: 1rem;
          font-weight: 600;
          text-align: center;
          border-radius: 12px;
          background: rgba(0, 255, 179, 0.1);
          border: 1px solid rgba(0, 255, 179, 0.2);
          color: #00ffb3;
        }

        .table-container {
          overflow-x: auto;
          margin: 2rem auto;
          background: rgba(15, 15, 35, 0.95);
          backdrop-filter: blur(25px);
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5),
                    0 0 0 1px rgba(255, 255, 255, 0.05),
                    inset 0 1px 0 rgba(255, 255, 255, 0.1);
          padding: 1.5rem;
        }

        .admin-table {
          width: 100%;
          border-collapse: collapse;
          background: transparent;
          color: #f1f1f1;
          font-size: 0.9rem;
        }

        .admin-table th {
          background: rgba(0, 255, 179, 0.1);
          color: #00ffb3;
          font-weight: 700;
          padding: 1rem 0.8rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          text-align: center;
          position: sticky;
          top: 0;
          backdrop-filter: blur(10px);
        }

        .admin-table td {
          padding: 0.8rem;
          border: 1px solid rgba(255, 255, 255, 0.05);
          text-align: center;
          background: rgba(255, 255, 255, 0.02);
        }

        .admin-table tr:nth-child(even) td {
          background: rgba(255, 255, 255, 0.04);
        }

        .admin-table tr:hover td {
          background: rgba(0, 255, 179, 0.08);
          transform: scale(1.01);
          transition: all 0.2s ease;
        }

        .no-data {
          text-align: center;
          font-size: 1.1rem;
          padding: 3rem;
          color: #00ffb3;
          background: rgba(0, 255, 179, 0.05);
          border-radius: 12px;
          margin: 1rem;
          font-weight: 600;
        }

        .admin-btn {
          padding: 1.1rem 2.5rem;
          background: linear-gradient(135deg, #00ffb3 0%, #00b3ff 50%, #0099ff 100%);
          color: #0a0a1a;
          border: none;
          border-radius: 16px;
          font-size: 1.1rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          box-shadow: 0 8px 25px rgba(0, 179, 255, 0.3);
          font-family: inherit;
          letter-spacing: 0.5px;
          margin-top: 2rem;
        }

        .admin-btn:hover {
          background: linear-gradient(135deg, #00e6a0 0%, #0099ff 50%, #0077ff 100%);
          box-shadow: 0 12px 35px rgba(0, 179, 255, 0.5), 
                      0 0 0 1px rgba(255, 255, 255, 0.1);
          transform: translateY(-3px) scale(1.02);
        }

        .admin-btn:disabled {
          background: #666;
          cursor: not-allowed;
          transform: none;
          box-shadow: none;
        }

        input[type="checkbox"] {
          width: 18px;
          height: 18px;
          accent-color: #00ffb3;
          cursor: pointer;
          transform: scale(1.1);
        }

        @keyframes fadeIn {
          from { 
            opacity: 0; 
            transform: translateY(20px); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0); 
          }
        }

        .table-container, .admin-btn {
          animation: fadeIn 0.6s ease-out;
        }

        @media (max-width: 768px) {
          .admin-dashboard {
            padding: 1rem;
          }
          
          .table-container {
            padding: 1rem;
            margin: 1rem auto;
          }
          
          .admin-table {
            font-size: 0.8rem;
          }
          
          .admin-table th,
          .admin-table td {
            padding: 0.5rem 0.3rem;
          }
        }
      `}</style>

      <button 
        className="back-btn"
        onClick={() => navigate('/AdminLogin')}
      >
        ← Back to Admin
      </button>
      <h2 className="admin-title">Voters to be Authenticated</h2>

      {statusMessage && <p className="status-text">{statusMessage}</p>} 

      <div className="table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>
                <input
                  type="checkbox"
                  onChange={handleSelectAll}
                  checked={selected.length === voters.length && voters.length > 0}
                />
              </th>
              <th>Voter UID</th>
              <th>Aadhar UID</th>
              <th>Name</th>
              <th>DOB</th>
              <th>House No</th>
              <th>Street</th>
              <th>Location</th>
              <th>Pincode</th>
              <th>Remarks</th>
              <th>State</th>
              <th>City</th>
              <th>Mobile</th>
              <th>Constituency</th>
              <th>Assembly</th>
              <th>Ward No</th>
              <th>Email</th>
              <th>Gender</th>
              <th>Father/Husband Name</th>
              <th>Expiry</th>
            </tr>
          </thead>
          <tbody>
            {voters.length > 0 ? (
              voters.map((voter, index) => (
                <tr key={index}>
                  <td>
                    <input
                      type="checkbox"
                      checked={selected.includes(voter.voter_uid)}
                      onChange={() => handleSelect(voter.voter_uid)}
                    />
                  </td>
                  <td>{voter.voter_uid}</td>
                  <td>{voter.aadhar_uid}</td>
                  <td>{voter.name}</td>
                  <td>{voter.dob}</td>
                  <td>{voter.house_no}</td>
                  <td>{voter.street_name}</td>
                  <td>{voter.location}</td>
                  <td>{voter.pincode}</td>
                  <td>{voter.remarks}</td>
                  <td>{voter.state}</td>
                  <td>{voter.city}</td>
                  <td>{voter.mob}</td>
                  <td>{voter.constituency}</td>
                  <td>{voter.assembly}</td>
                  <td>{voter.ward_no}</td>
                  <td>{voter.email}</td>
                  <td>{voter.gender}</td>
                  <td>{voter.father_or_husband_name}</td>
                  <td>{voter.expiry}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="20" className="no-data">
                  🎉 No more records left to be authenticated
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {voters.length > 0 && (
        <button className="admin-btn" onClick={handleApprove}>
          Approve & Save Selected
        </button>
      )}
    </div>
  );
};

export default UpdateAuthenticate;
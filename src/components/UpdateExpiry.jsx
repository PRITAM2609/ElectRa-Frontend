import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';

const UpdateExpiry = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    voter_uid: '',
    aadhar_uid: '',
    mob: ''
  });
  const [voterData, setVoterData] = useState(null);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  // States and cities (keeping as is)
  const statesAndCities = {
    "Andhra Pradesh": [
        "Araku", "Srikakulam", "Vizianagaram", "Visakhapatnam", "Anakapalli",
        "Kakinada", "Amalapuram", "Rajahmundry", "Narasapuram", "Eluru",
        "Machilipatnam", "Vijayawada", "Guntur", "Narasaraopet", "Bapatla",
        "Ongole", "Nandyal", "Kurnool", "Anantapur", "Hindupur", "Kadapa",
        "Nellore", "Tirupati", "Chittoor"
    ],
    "Arunachal Pradesh": ["Arunachal West", "Arunachal East"],
    "Assam": [
        "Karimganj", "Silchar", "Autonomous District", "Dhubri",
        "Kokrajhar", "Barpeta", "Gauhati", "Mangaldoi", "Tezpur",
        "Nowgong", "Kaliabor", "Jorhat", "Dibrugarh", "Lakhimpur"
    ],
    "Bihar": [
        "Valmiki Nagar", "Paschim Champaran", "Purvi Champaran", "Sheohar", "Sitamarhi",
        "Madhubani", "Jhanjharpur", "Supaul", "Araria", "Kishanganj",
        "Katihar", "Purnia", "Madhepura", "Darbhanga", "Muzaffarpur",
        "Vaishali", "Gopalganj", "Siwan", "Maharajganj", "Saran",
        "Hajipur", "Ujiarpur", "Samastipur", "Begusarai", "Khagaria",
        "Bhagalpur", "Banka", "Munger", "Nalanda", "Patna Sahib",
        "Pataliputra", "Arrah", "Buxar", "Sasaram", "Karakat", "Aurangabad",
        "Gaya", "Nawada", "Jamui"
    ],
    "Chhattisgarh": [
        "Surguja", "Raigarh", "Janjgir", "Korba", "Bilaspur",
        "Rajnandgaon", "Durg", "Raipur", "Mahasamund", "Bastar", "Kanker"
    ],
    "Goa": ["North Goa", "South Goa"],
    "Gujarat": [
        "Kachchh", "Banaskantha", "Patan", "Mahesana", "Sabarkantha",
        "Gandhinagar", "Ahmedabad East", "Ahmedabad West", "Surendranagar",
        "Rajkot", "Porbandar", "Jamnagar", "Junagadh", "Amreli", "Bhavnagar",
        "Anand", "Kheda", "Panchmahal", "Dahod", "Vadodara", "Chhota Udaipur",
        "Bharuch", "Bardoli", "Surat", "Valsad"
    ],
    "Haryana": [
        "Ambala", "Kurukshetra", "Karnal", "Sonipat", "Rohtak", "Hisar",
        "Sirsa", "Bhiwani-Mahendragarh", "Gurgaon", "Faridabad"
    ],
    "Himachal Pradesh": ["Kangra", "Mandi", "Hamirpur", "Shimla"],
    "Jharkhand": [
        "Rajmahal", "Dumka", "Godda", "Chatra", "Kodarma", "Hazaribagh",
        "Ranchi", "Khunti", "Lohardaga", "Palamu", "Singhbhum", "Jamshedpur", "Dhanbad", "Giridih"
    ],
    "Karnataka": [
        "Chikkodi", "Belgaum", "Bagalkot", "Bijapur", "Gulbarga", "Raichur",
        "Koppal", "Bellary", "Bidar", "Haveri", "Dharwad", "Uttara Kannada",
        "Shimoga", "Davangere", "Chitradurga", "Tumkur", "Mandya",
        "Mysore", "Chamarajanagar", "Hassan", "Udupi Chikmagalur", "Dakshina Kannada",
        "Bangalore Rural", "Bangalore North", "Bangalore Central", "Bangalore South", "Chikkaballapur", "Kolar"
    ],
    "Kerala": [
        "Kasaragod", "Kannur", "Vatakara", "Kozhikode", "Wayanad",
        "Malappuram", "Ponnani", "Alathur", "Palakkad", "Thrissur",
        "Chalakudy", "Ernakulam", "Idukki", "Kottayam", "Alappuzha",
        "Mavelikkara", "Pathanamthitta", "Kollam", "Attingal", "Thiruvananthapuram"
    ],
    "Madhya Pradesh": [
        "Morena", "Bhind", "Gwalior", "Guna", "Sagar", "Tikamgarh",
        "Damoh", "Khajuraho", "Satna", "Rewa", "Sidhi", "Shahdol",
        "Jabalpur", "Mandla", "Balaghat", "Chhindwara", "Hoshangabad",
        "Betul", "Vidisha", "Bhopal", "Rajgarh", "Dewas", "Ujjain",
        "Mandsaur", "Ratlam", "Dhar", "Indore", "Khargone", "Khandwa"
    ],
    "Maharashtra": [
        "Nandurbar", "Dhule", "Jalgaon", "Raver", "Buldhana", "Akola",
        "Amravati", "Wardha", "Nagpur", "Ramtek", "Bhandara-Gondiya",
        "Gadchiroli-Chimur", "Chandrapur", "Yavatmal-Washim", "Hingoli",
        "Nanded", "Parbhani", "Jalna", "Aurangabad", "Dindori", "Nashik",
        "Palghar", "Bhiwandi", "Kalyan", "Thane", "Mumbai North", "Mumbai North West",
        "Mumbai North East", "Mumbai North Central", "Mumbai South Central", "Mumbai South",
        "Raigad", "Maval", "Pune", "Baramati", "Shirur", "Ahmednagar",
        "Shirdi", "Beed", "Osmanabad", "Latur", "Solapur", "Madha", "Sangli",
        "Satara", "Ratnagiri-Sindhudurg", "Kolhapur", "Hatkanangle"
    ],
    "Manipur": ["Inner Manipur", "Outer Manipur"],
    "Meghalaya": ["Shillong", "Tura"],
    "Mizoram": ["Mizoram"],
    "Nagaland": ["Nagaland"],
    "Odisha": [
        "Bargarh", "Sundargarh", "Sambalpur", "Keonjhar", "Mayurbhanj",
        "Balasore", "Bhadrak", "Jajpur", "Kendrapara", "Jagatsinghpur",
        "Cuttack", "Puri", "Bhubaneswar", "Aska", "Berhampur", "Kalahandi",
        "Nabarangpur", "Balangir", "Kandhamal"
    ],
    "Punjab": [
        "Gurdaspur", "Amritsar", "Khadoor Sahib", "Jalandhar", "Hoshiarpur",
        "Anandpur Sahib", "Ludhiana", "Fatehgarh Sahib", "Faridkot", "Firozpur",
        "Bathinda", "Sangrur", "Patiala"
    ],
    "Rajasthan": [
        "Ganganagar", "Bikaner", "Churu", "Jhunjhunu", "Sikar", "Jaipur Rural",
        "Jaipur", "Alwar", "Bharatpur", "Karauli-Dholpur", "Dausa", "Tonk-Sawai Madhopur",
        "Ajmer", "Nagaur", "Pali", "Jodhpur", "Barmer", "Jalore", "Udaipur",
        "Banswara", "Chittorgarh", "Rajsamand", "Bhilwara", "Kota", "Jhalawar-Baran"
    ],
    "Sikkim": ["Sikkim"],
    "Tamil Nadu": [
        "Thiruvallur", "Chennai North", "Chennai South", "Chennai Central", "Sriperumbudur",
        "Kanchipuram", "Arakkonam", "Vellore", "Krishnagiri", "Dharmapuri",
        "Tiruvannamalai", "Arani", "Viluppuram", "Kallakurichi", "Salem",
        "Namakkal", "Erode", "Tiruppur", "Nilgiris", "Coimbatore",
        "Pollachi", "Dindigul", "Karur", "Tiruchirappalli", "Perambalur",
        "Cuddalore", "Chidambaram", "Mayiladuthurai", "Nagapattinam",
        "Thanjavur", "Sivaganga", "Madurai", "Theni", "Virudhunagar",
        "Ramanathapuram", "Thoothukkudi", "Tirunelveli", "Kanyakumari"
    ],
    "Telangana": [
        "Adilabad", "Peddapalle", "Karimnagar", "Nizamabad", "Zahirabad",
        "Medak", "Malkajgiri", "Secunderabad", "Hyderabad", "Chevella",
        "Mahbubnagar", "Nagarkurnool", "Nalgonda", "Bhongir", "Warangal",
        "Mahabubabad", "Khammam"
    ],
    "Tripura": ["Tripura West", "Tripura East"],
    "Uttar Pradesh": [
        "Saharanpur", "Kairana", "Muzaffarnagar", "Bijnor", "Nagina",
        "Moradabad", "Rampur", "Sambhal", "Amroha", "Meerut", "Baghpat",
        "Ghaziabad", "Gautam Buddha Nagar", "Bulandshahr", "Aligarh", "Hathras",
        "Mathura", "Agra", "Fatehpur Sikri", "Firozabad", "Mainpuri", "Etah",
        "Badaun", "Aonla", "Bareilly", "Pilibhit", "Shahjahanpur", "Kheri",
        "Dhaurahra", "Sitapur", "Hardoi", "Misrikh", "Unnao", "Mohanlalganj",
        "Lucknow", "Rae Bareli", "Amethi", "Sultanpur", "Pratapgarh",
        "Kaushambi", "Phulpur", "Allahabad", "Fatehpur", "Banda", "Hamirpur",
        "Jalaun", "Jhansi", "Lalitpur", "Kanpur", "Akbarpur", "Farrukhabad",
        "Etawah", "Kannauj", "Auraiya", "Kanpur Dehat", "Barabanki",
        "Faizabad", "Ambedkar Nagar", "Bahraich", "Kaiserganj", "Gonda",
        "Domariyaganj", "Basti", "Sant Kabir Nagar", "Maharajganj",
        "Gorakhpur", "Kushi Nagar", "Deoria", "Ballia", "Ghazipur",
        "Chandauli", "Varanasi", "Mirzapur", "Robertsganj", "Bhadohi",
        "Jaunpur", "Machhlishahr"
    ],
    "Uttarakhand": ["Tehri Garhwal", "Garhwal", "Almora", "Nainital-Udhamsingh Nagar", "Haridwar"],
    "West Bengal": [
        "Cooch Behar", "Alipurduars", "Jalpaiguri", "Darjeeling", "Raiganj",
        "Balurghat", "Maldaha Uttar", "Maldaha Dakshin", "Jangipur", "Baharampur",
        "Murshidabad", "Krishnanagar", "Ranaghat", "Bangaon", "Barrackpore",
        "Dum Dum", "Barasat", "Basirhat", "Jaynagar", "Mathurapur",
        "Diamond Harbour", "Jadavpur", "Kolkata Dakshin", "Kolkata Uttar",
        "Howrah", "Uluberia", "Serampore", "Hooghly", "Arambagh",
        "Tamluk", "Kanthi", "Ghatal", "Jhargram", "Medinipur", "Purulia",
        "Bankura", "Bishnupur", "Asansol", "Bardhaman-Durgapur", "Bardhaman-Purba",
        "Bolpur", "Birbhum"
    ],
    "Andaman and Nicobar Islands": ["Andaman and Nicobar Islands"],
    "Chandigarh": ["Chandigarh"],
    "Dadra and Nagar Haveli and Daman and Diu": ["Dadra and Nagar Haveli and Daman and Diu"],
    "Delhi": [
        "Chandni Chowk", "North East Delhi", "East Delhi", "New Delhi",
        "North West Delhi", "West Delhi", "South Delhi"
    ],
    "Jammu and Kashmir": ["Baramulla", "Srinagar", "Anantnag-Rajouri", "Udhampur", "Jammu"],
    "Ladakh": ["Ladakh"],
    "Lakshadweep": ["Lakshadweep"],
    "Puducherry": ["Puducherry"]
  };

  // Derived options
  const stateOptions = useMemo(() => Object.keys(statesAndCities), []);
  const cityOptions = useMemo(() => {
    const st = voterData?.state;
    return st && statesAndCities[st] ? statesAndCities[st] : [];
  }, [voterData?.state]);

  // Handle search inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Fetch voter by UID/Aadhaar/Mobile
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    setVoterData(null);

    const filled = Object.values(formData).filter((val) => val.trim() !== '');
    if (filled.length !== 1) {
      setError('Please fill only one field (voter_uid OR aadhar_uid OR mob).');
      return;
    }

    try {
      //const response = await fetch('http://localhost/get_voter_expiry.php', {
      const response = await fetch('http://localhost/E-Voting(All)/EVotingPHP/get_voter_expiry.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      if (data.success) {
        setVoterData(data.voter);
      } else {
        setError(data.message || 'Voter is not signed up.');
      }
    } catch (err) {
      setError('Error fetching data.');
    }
  };

  // Handle generic editing inputs
  const handleVoterChange = (e) => {
    setVoterData({
      ...voterData,
      [e.target.name]: e.target.value
    });
  };

  // Handle state -> city cascade
  const handleStateChange = (e) => {
    const newState = e.target.value;
    setVoterData((prev) => {
      const prevCity = prev?.city || '';
      const validCities = statesAndCities[newState] || [];
      const cityStillValid = validCities.includes(prevCity);
      return {
        ...prev,
        state: newState,
        city: cityStillValid ? prevCity : ''
      };
    });
  };

  // Save changes
  const handleUpdate = async () => {
    try {
      //const response = await fetch('http://localhost/update_voter.php', {
      const response = await fetch('http://localhost/E-Voting(All)/EVotingPHP/update_voter.php', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(voterData)
      });
      const data = await response.json();
      if (data.success) {
        alert('Voter details updated successfully ✅');
        setVoterData(null);
        setFormData({ voter_uid: '', aadhar_uid: '', mob: '' });
        setMessage('');
        setError('');
      } else {
        setError(data.message || 'Update failed.');
        setMessage('');
      }
    } catch (err) {
      setError('Error updating voter.');
      setMessage('');
    }
  };

  return (
    <div className="update-expiry-container">
      <style>{`
        .update-expiry-container {
          min-height: 100vh;
          background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
          padding: 2rem;
          font-family: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .back-btn {
          padding: 0.8rem 1.5rem;
          margin-bottom: 2rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          color: #00ffb3db;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
        }
        .back-btn:hover {
          background: rgba(0, 255, 179, 0.1);
          border-color: rgba(0, 255, 179, 0.3);
          color: #00e6a1ba;
          transform: translateX(-5px);
        }

        h2 {
          text-align: center;
          margin-bottom: 2.5rem;
          font-size: 2.25rem;
          font-weight: 800;
          background: linear-gradient(135deg, #00ffb3bf 0%, #00d5ffaa 100%);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 0 0 30px rgba(0, 255, 179, 0.4);
        }

        form, .result-box {
          background: rgba(15, 15, 35, 0.95);
          backdrop-filter: blur(25px);
          border-radius: 24px;
          padding: 2.5rem;
          margin-bottom: 2rem;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5),
                    0 0 0 1px rgba(255, 255, 255, 0.05),
                    inset 0 1px 0 rgba(255, 255, 255, 0.1);
          animation: fadeIn 0.6s ease-out;
        }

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

        label {
          font-weight: 600;
          margin-top: 1rem;
          margin-bottom: 0.5rem;
          color: #00ffb3c7;
          font-size: 0.95rem;
          display: block;
        }

        input, select {
          width: 97%;
          padding: 1rem 1.25rem;
          border: 1.5px solid rgba(0, 255, 179, 0.2);
          border-radius: 16px;
          background: rgba(10, 10, 25, 0.6);
          color: #ffffff;
          font-size: 1rem;
          font-family: inherit;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          outline: none;
        }

        input:focus, select:focus {
          border-color: #00ffb3d1;
          box-shadow: 0 0 0 3px rgba(0, 255, 179, 0.15), 
                      0 0 20px rgba(0, 255, 179, 0.3);
          background: rgba(15, 15, 35, 0.8);
          transform: translateY(-2px);
        }

        select:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .save-btn {
          width: 100%;
          padding: 1.1rem 2rem;
          margin-top: 2rem;
          background: linear-gradient(135deg, #00ffb3d1 0%, #00b3ffb2 50%, #0099ffb4 100%);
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
          position: relative;
          overflow: hidden;
        }

        .save-btn:hover {
          background: linear-gradient(135deg, #00e6a1b3 0%, #0099ffaa 50%, #0077ffaa 100%);
          box-shadow: 0 12px 35px rgba(0, 179, 255, 0.5), 
                      0 0 0 1px rgba(255, 255, 255, 0.1);
          transform: translateY(-3px) scale(1.02);
        }

        .error {
          color: #ff6b6b;
          text-align: center;
          font-weight: 600;
          padding: 1rem;
          background: rgba(255, 107, 107, 0.1);
          border: 1px solid rgba(255, 107, 107, 0.2);
          border-radius: 12px;
          margin: 1rem 0;
        }

        .success {
          color: #00ffb3b7;
          text-align: center;
          font-weight: 600;
          padding: 1rem;
          background: rgba(0, 255, 179, 0.1);
          border: 1px solid rgba(0, 255, 179, 0.2);
          border-radius: 12px;
          margin: 1rem 0;
        }

        .result-box h3 {
          margin-bottom: 2rem;
          color: #00ffb3b1;
          text-align: center;
          font-size: 1.5rem;
          font-weight: 700;
        }

        .form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem 2rem;
        }

        @media (max-width: 768px) {
          .form-grid {
            grid-template-columns: 1fr;
          }
          
          .update-expiry-container {
            padding: 1rem;
          }
          
          form, .result-box {
            padding: 1.5rem;
          }
        }
      `}</style>

      <button 
        type="button" 
        className="back-btn" 
        onClick={() => navigate('/AdminLogin')}
      >
        ← Back to Admin
      </button>

      <h2>Check / Update Voter Details</h2>

      {!voterData && (
        <form onSubmit={handleSubmit}>
          <label>Voter UID</label>
          <input
            type="text"
            name="voter_uid"
            placeholder="Enter Voter UID"
            value={formData.voter_uid}
            onChange={handleChange}
          />
          <label>Aadhaar UID</label>
          <input
            type="text"
            name="aadhar_uid"
            placeholder="Enter Aadhaar UID"
            value={formData.aadhar_uid}
            onChange={handleChange}
          />
          <label>Mobile Number</label>
          <input
            type="text"
            name="mob"
            placeholder="Enter Mobile Number"
            value={formData.mob}
            onChange={handleChange}
          />
          <button className="save-btn" type="submit">Check Voter</button>
        </form>
      )}

      {error && <p className="error">{error}</p>}
      {message && <p className="success">{message}</p>}

      {voterData && (
        <div className="result-box">
          <h3>Edit Voter Details</h3>
          <div className="form-grid">
            <div>
              <label>Voter UID</label>
              <input type="text" name="voter_uid" value={voterData.voter_uid || ''} onChange={handleVoterChange} />
            </div>

            <div>
              <label>Aadhaar UID</label>
              <input type="text" name="aadhar_uid" value={voterData.aadhar_uid || ''} onChange={handleVoterChange} />
            </div>

            <div>
              <label>Name</label>
              <input type="text" name="name" value={voterData.name || ''} onChange={handleVoterChange} />
            </div>

            <div>
              <label>Age</label>
              <input type="number" name="age" value={voterData.age || ''} onChange={handleVoterChange} />
            </div>

            <div>
              <label>House No</label>
              <input type="text" name="house_no" value={voterData.house_no || ''} onChange={handleVoterChange} />
            </div>

            <div>
              <label>Street Name</label>
              <input type="text" name="street_name" value={voterData.street_name || ''} onChange={handleVoterChange} />
            </div>

            <div>
              <label>Location</label>
              <input type="text" name="location" value={voterData.location || ''} onChange={handleVoterChange} />
            </div>

            <div>
              <label>Pincode</label>
              <input type="number" name="pincode" value={voterData.pincode || ''} onChange={handleVoterChange} />
            </div>

            <div>
              <label>Remarks</label>
              <input type="text" name="remarks" value={voterData.remarks || ''} onChange={handleVoterChange} />
            </div>

            <div>
              <label>State</label>
              <select name="state" value={voterData.state || ''} onChange={handleStateChange}>
                <option value="">Select State</option>
                {stateOptions.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            <div>
              <label>City</label>
              <select name="city" value={voterData.city || ''} onChange={handleVoterChange} disabled={!voterData?.state}>
                <option value="">Select City</option>
                {cityOptions.map((ct) => (
                  <option key={ct} value={ct}>{ct}</option>
                ))}
              </select>
            </div>

            <div>
              <label>Mobile</label>
              <input type="text" name="mob" value={voterData.mob || ''} onChange={handleVoterChange} />
            </div>

            <div>
              <label>Constituency</label>
              <input type="number" name="constituency" value={voterData.constituency || ''} onChange={handleVoterChange} />
            </div>

            <div>
              <label>Assembly</label>
              <input type="number" name="assembly" value={voterData.assembly || ''} onChange={handleVoterChange} />
            </div>

            <div>
              <label>Ward No</label>
              <input type="number" name="ward_no" value={voterData.ward_no || ''} onChange={handleVoterChange} />
            </div>

            <div>
              <label>Email</label>
              <input type="email" name="email" value={voterData.email || ''} onChange={handleVoterChange} />
            </div>

            <div>
              <label>Gender</label>
              <select name="gender" value={voterData.gender || ''} onChange={handleVoterChange}>
                <option value="">Select Gender</option>
                <option value="m">Male</option>
                <option value="f">Female</option>
              </select>
            </div>

            <div>
              <label>Father / Husband Name</label>
              <input type="text" name="father_or_husband_name" value={voterData.father_or_husband_name || ''} onChange={handleVoterChange} />
            </div>

            <div>
              <label>Expiry Date</label>
              <input type="date" name="expiry" value={voterData.expiry || ''} onChange={handleVoterChange} />
            </div>

            <div>
              <label>Authenticated Initial</label>
              <input type="text" name="authenticated_initial" value={voterData.authenticated_initial || ''} onChange={handleVoterChange} />
            </div>
          </div>

          <button className="save-btn" type="button" onClick={handleUpdate}>Save Changes</button>
        </div>
      )}
    </div>
  );
};

export default UpdateExpiry;
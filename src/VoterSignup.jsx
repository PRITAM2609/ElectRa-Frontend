import React, { useState } from 'react';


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



const VoterSignup = () => {
  const [formData, setFormData] = useState({
    voter_uid: '',
    aadhar_uid: '',
    name: '',
    dob: '',
    house_no: '',
    street_name: '',
    location: '',
    pincode: '',
    state: '',
    city: '',
    mob: '',
    email: '',
    gender: '',
    father_or_husband_name: '',
    constituency: '',
    assembly: '',
    ward_no: '',
  });

  const [isPreview, setIsPreview] = useState(false); // toggle preview

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'aadhar_uid' && value.length > 12) return;
    if (name === 'mob' && value.length > 10) return;

    // reset city if state changes
    if (name === 'state') {
      setFormData((prev) => ({ ...prev, state: value, city: '' }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handlePreview = (e) => {
    e.preventDefault();
    setIsPreview(true);
  };

  const handleEdit = () => setIsPreview(false);

  const handleSubmit = () => {
    //fetch("http://localhost/submit_voter.php", {
    fetch("http://localhost/E-Voting(All)/EVotingPHP/submit_voter.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    })
      .then(res => res.json())
      .then(data => {
        console.log(data);
        alert('Form submitted successfully!');
        setIsPreview(false);
      })
      .catch(err => console.error(err));
  };

  const fields = [
    ['Voter UID', 'voter_uid'],
    ['Aadhar UID', 'aadhar_uid'],
    ['Full Name', 'name'],
    ['Date of Birth', 'dob'],
    ['House No.', 'house_no'],
    ['Street Name', 'street_name'],
    ['Location', 'location'],
    ['Pincode', 'pincode'],
    ['Mobile Number', 'mob'],
    ['Email', 'email'],
    ["Father's or Husband's Name", 'father_or_husband_name'],
    ['Constituency', 'constituency'],
    ['Assembly', 'assembly'],
    ['Ward No.', 'ward_no'],
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
        
        body { 
          font-family: 'Inter', sans-serif; 
          background: linear-gradient(135deg, #0f0f23 0%, #1a1a2e 50%, #16213e 100%);
          margin: 0; 
          padding: 0;
          min-height: 100vh;
        }
        
        .form-container, .preview-container { 
          max-width: 700px; 
          margin: 40px auto; 
          padding: 3rem 3.5rem;
          background: rgba(15, 15, 35, 0.95);
          backdrop-filter: blur(25px);
          border-radius: 24px;
          border: 1px solid rgba(255, 255, 255, 0.1);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5),
                     0 0 0 1px rgba(255, 255, 255, 0.05),
                     inset 0 1px 0 rgba(255, 255, 255, 0.1);
          color: #ffffff;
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
        
        h2 { 
          text-align: center; 
          margin-bottom: 2.5rem; 
          font-size: 2.25rem;
          font-weight: 800;
          background: linear-gradient(135deg, #00ffb3 0%, #00d4ff 100%);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-shadow: 0 0 30px rgba(0, 255, 179, 0.4);
        }
        
        .form-group { 
          display: flex; 
          flex-direction: column; 
          margin-bottom: 1.5rem; 
        }
        
        .form-group label { 
          margin-bottom: 0.75rem; 
          font-weight: 600; 
          color: #00ffb3;
          font-size: 0.95rem;
        }
        
        .form-group input, .form-group select { 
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
        
        .form-group input:focus, .form-group select:focus { 
          border-color: #00ffb3;
          box-shadow: 0 0 0 3px rgba(0, 255, 179, 0.15), 
                      0 0 20px rgba(0, 255, 179, 0.3);
          background: rgba(15, 15, 35, 0.8);
          transform: translateY(-2px);
        }
        
        .form-group input::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }
        
        button { 
          padding: 1.1rem 2rem;
          border: none;
          border-radius: 16px;
          font-size: 1.1rem;
          font-weight: 700;
          cursor: pointer;
          margin-top: 1rem;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          font-family: inherit;
          letter-spacing: 0.5px;
          position: relative;
          overflow: hidden;
        }
        
        button.preview { 
          background: linear-gradient(135deg, #00ffb3 0%, #00b3ff 50%, #0099ff 100%);
          color: #0a0a1a;
          width: 100%;
          box-shadow: 0 8px 25px rgba(0, 179, 255, 0.3);
        } 
        
        button.preview:hover { 
          background: linear-gradient(135deg, #00e6a0 0%, #0099ff 50%, #0077ff 100%);
          box-shadow: 0 12px 35px rgba(0, 179, 255, 0.5), 
                      0 0 0 1px rgba(255, 255, 255, 0.1);
          transform: translateY(-3px) scale(1.02);
        }
        
        button.edit { 
          background: rgba(255, 193, 7, 0.9);
          color: #000;
          margin-right: 1rem;
          box-shadow: 0 8px 25px rgba(255, 193, 7, 0.3);
        } 
        
        button.edit:hover { 
          background: rgba(255, 193, 7, 1);
          box-shadow: 0 12px 35px rgba(255, 193, 7, 0.5);
          transform: translateY(-3px) scale(1.02);
        }
        
        button.submit { 
          background: linear-gradient(135deg, #28a745 0%, #20c997 100%);
          color: #fff;
          box-shadow: 0 8px 25px rgba(40, 167, 69, 0.3);
        } 
        
        button.submit:hover { 
          background: linear-gradient(135deg, #218838 0%, #1ea085 100%);
          box-shadow: 0 12px 35px rgba(40, 167, 69, 0.5);
          transform: translateY(-3px) scale(1.02);
        }
        
        .preview-row { 
          justify-content: space-between; 
          align-items: center;
          padding: 1rem 0; 
          border-bottom: 1px solid rgba(255, 255, 255, 0.1); 
          transition: all 0.2s ease;
        }
        
        .preview-row:hover {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          padding: 1rem;
          margin: 0 -1rem;
        }
        
        .preview-row:last-child { 
          border-bottom: none; 
        }
        
        .preview-label { 
          font-weight: 600; 
          color: #00ffb3;
          min-width: 200px;
        }
        
        .preview-value { 
          color: #ffffff;
          font-weight: 500;
          text-align: right;
          flex: 1;
        }
        
        .button-group {
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 1rem;
          margin-top: 2rem;
        }
        
        @media (max-width: 768px) {
          .form-container, .preview-container {
            margin: 20px auto;
            padding: 2rem 1.5rem;
          }
          
          h2 {
            font-size: 1.8rem;
          }
          
          .preview-row {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }
          
          .preview-value {
            text-align: left;
          }
          
          .button-group {
            flex-direction: column;
            gap: 1rem;
          }
          
          button.edit, button.submit {
            margin-right: 0;
            width: 100%;
          }
        }
        
        @media (max-width: 480px) {
          .form-container, .preview-container {
            padding: 1.5rem 1rem;
            margin: 10px;
          }
          
          h2 {
            font-size: 1.5rem;
            margin-bottom: 2rem;
          }
        }
      `}</style>

      {!isPreview ? (
        <form className="form-container" onSubmit={handlePreview}>
          <h2>E-Voting Registration</h2>

          {fields.map(([label, name]) => {
            let type = 'text';
            if (name === 'dob') type = 'date';
            if (name === 'email') type = 'email';
            return (
              <div className="form-group" key={name}>
                <label htmlFor={name}>{label}</label>
                <input
                  type={type}
                  id={name}
                  name={name}
                  required={label.includes('*')}
                  value={formData[name]}
                  onChange={handleChange}
                />
              </div>
            );
          })}

          {/* State Dropdown */}
          <div className="form-group">
            <label htmlFor="state">State *</label>
            <select id="state" name="state" value={formData.state} onChange={handleChange} required>
              <option value="">-- Select State --</option>
              {Object.keys(statesAndCities).map((state) => (
                <option key={state} value={state}>{state}</option>
              ))}
            </select>
          </div>

          {/* City Dropdown */}
          {formData.state && (
            <div className="form-group">
              <label htmlFor="city">City *</label>
              <select
                id="city"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
              >
                <option value="">-- Select City --</option>
                {statesAndCities[formData.state].map((city) => (
                  <option key={city} value={city}>{city}</option>
                ))}
              </select>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="gender">Gender *</label>
            <select id="gender" name="gender" value={formData.gender} onChange={handleChange} required>
              <option value="">-- Select Gender --</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <button type="submit" className="preview">Preview</button>
        </form>
      ) : (
        <div className="preview-container">
          <h2>Preview Your Details</h2>
          {Object.keys(formData).map((key) => (
            <div className="preview-row" key={key}>
              <span className="preview-label">{key.replace(/_/g, ' ')}:</span>
              <span className="preview-value">{formData[key] || 'Not filled'}</span>
            </div>
          ))}
          <div style={{ marginTop: '25px', textAlign: 'center' }}>
  <button type="button" className="edit" onClick={handleEdit}>Edit</button>
  
  <form
    style={{ display: 'inline-block', marginLeft: '10px' }}
    method="POST"
    //action="http://localhost/submit_voter.php"
    action="http://localhost/E-Voting(All)/EVotingPHP/submit_voter.php"
  >
    {Object.keys(formData).map((key) => (
      <input
        key={key}
        type="hidden"
        name={key}
        value={formData[key]}
      />
    ))}
    <button type="submit" className="submit">Submit</button>
  </form>
</div>
        </div>
      )}
    </>
  );
};

export default VoterSignup;

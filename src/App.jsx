import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Feature from './components/Feature';
import FAQ from './components/FAQ';
import Reviews from './components/Reviews';
import VoterLogin from './VoterLogin';         
import VoterSignup from './VoterSignup';       
import CandidateLogin from './CandidateLogin'; 
import CandidateSignup from './CandidateSignup'; 
import UpdateExpiry from './components/UpdateExpiry';
import UpdateAuthenticate from './components/UpdateAuthenticate';
import AdminLogin from './components/AdminLogin';
import VotingPage from './components/VotingPage';
import ResultsPage from './components/ResultsPage';
import OTPVerify from "./components/OTPVerify";
import PollingYears from "./components/PollingYears";
import ResultShowPage from "./components/ResultShowPage";

function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
      <div className="divider"></div>
      <Feature /><br /><br /><br /><br />
      <br /><br />
      <Reviews /><br /><br /><br />
      <FAQ />
    </>
  );
}

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          {/* Home */}
          <Route path="/" element={<HomePage />} />

          {/* Voter Routes */}
          <Route path="/VoterLogin" element={<VoterLogin />} />
          <Route path="/VoterSignup" element={<VoterSignup />} />
          <Route path="/verify_otp" element={<OTPVerify />} />

          {/* Candidate Routes */}
          <Route path="/CandidateLogin" element={<CandidateLogin />} />
          <Route path="/CandidateSignup" element={<CandidateSignup />} />

          {/* Admin Routes */}
          <Route path="/AdminLogin" element={<AdminLogin />} />
          <Route path="/UpdateExpiry" element={<UpdateExpiry />} />
          <Route path="/UpdateAuthenticate" element={<UpdateAuthenticate />} />

          {/* Voting / Results */}
          <Route path="/VotingPage" element={<VotingPage />} />
          <Route path="/ResultsPage" element={<ResultsPage />} />
          <Route path="/PollingYears" element={<PollingYears />} />
          
          {/* Dynamic Result Page for selected year */}
          <Route path="/results/:year" element={<ResultShowPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;

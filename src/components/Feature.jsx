import React from 'react';
import '../App.css';


const Feature = () => {
  return (
    <div className="features-container">
      <h1 id='headingf'><i>FEATURE's</i></h1>
      <h2>All the essentials for your well-being in one go..</h2>
      
      <div className="features-grid">
        {featuresData.map((feature, index) => (
          <div className="feature-card" key={index}>
            <div className="feature-icon">{feature.icon}</div>
            <h3 className="feature-title">{feature.title}</h3>
            <p className="feature-desc">{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const featuresData = [
  {
    icon: '💬',
    title: 'Voting is now at your Fingertip',
    description: 'Cast your vote,anytime,anywhere.'
  },
  {
    icon: '📊',
    title: 'Analyze Stats',
    description: 'After the Completetion of the process,Detailed stats about the voting results,the winners and thier margin of victory will be provided.'
  },
  {
    icon: '⏰',
    title: 'Auto Reminders',
    description: 'Automatically notify you when the date comes near.'
  },
  {
    icon: '🗂️',
    title: 'Records Tracking',
    description: 'Save and access all your voting data(if u are a voter) or all the voting data along with win/loss margin,area from where u stood,etc(if u are a candidate).'
  },
  {
    icon: '🤖',
    title: 'AI Assistant For Participating Candidates',
    description: 'Our AI analyzes your inputs to generate a summary and critical score, helping track risk and your chances of winnin from a particular constituency'
  },
  {
    icon: '🔒',
    title: 'Privacy First',
    description: 'Your Data security is our 1st priority.'
  }
];

export default Feature;
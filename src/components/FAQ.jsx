import React, { useState } from 'react';
import '../App.css';
const faqData = [
  {
    question: '🟡 What is ElectRa?',
    answer:
      'ElectRa is a secure online voting platform designed to simplify the election process and make voting accessible to everyone from the comfort of their home.',
  },
  {
    question: '🟡 Is online voting secure?',
    answer:
      "Yes. ElectRa uses end-to-end encryption, secure authentication, and blockchain logging to ensure your vote is confidential, tamper-proof, and verifiable.",
  },
  {
    question: '🟡 How do I register to vote on ElectRa?',
    answer:
      'You can register using your government-issued ID and mobile number. Once verified, you’ll be eligible to vote in your designated elections.',
  },
  {
    question: '🟡 Can I change my vote after submitting?',
    answer:
      'No. Once a vote is cast and confirmed, it is securely recorded and cannot be changed to ensure fairness and integrity.',
  },
  {
    question: '🟡 What if I lose connection during voting?',
    answer:
      'If you lose connection before submitting, your vote won’t be recorded. Simply log in again and resume the process from the last saved step.',
  },
  {
    question: '🟡 Is online voting legally valid in my country?',
    answer:
      'ElectRa is used in regions where e-voting is supported by law. Please check your local election authority’s guidelines.',
  },
  {
    question: '🟡 Is my vote anonymous?',
    answer:
      'Absolutely. Your identity is verified only during login. After that, votes are anonymized and stored separately from user information.',
  }
];
const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAnswer = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="faq-container">
      <h1 id="headingf">Let’s Clear Things Up</h1>
      <p id="strong1"><strong>Got Questions? No Problem.We’ve Got Answers...</strong></p>
      
      <div className="faq-section">
        {faqData.map((item, index) => (
          <div className="faq-item" key={index}>
            <h3
              className={`faq-question ${activeIndex === index ? 'active' : ''}`}
              onClick={() => toggleAnswer(index)}
            >
              {item.question}
            </h3>
            <div className={`faq-answer ${activeIndex === index ? 'show' : ''}`}>
              {activeIndex === index && <p>{item.answer}</p>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;

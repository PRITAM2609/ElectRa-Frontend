import React, { useState, useEffect } from 'react';
import '../App.css'; // Or Reviews.css
import personM7 from '../assets/users/person-m-7.webp';
import personM9 from '../assets/users/person-m-9.webp';
import personF5 from '../assets/users/person-f-5.webp';
import personF8 from '../assets/users/person-f-8.webp';
import personF10 from '../assets/users/person-f-10.webp';

const reviewData = [
  {
    name: 'Aarav Sharma',
    role: 'College Student',
    image: personM7,
    feedback: `Using ElectRa was an incredible experience. I could vote from home without stress. Everything felt secure and easy.`,
  },
  {
    name: 'Mira Das',
    role: 'Software Engineer',
    image: personF5,
    feedback: `Finally, a voting system that works smoothly! I was impressed by ElectRa’s clean interface and strong security.`,
  },
  {
    name: 'Raghav Nair',
    role: 'Research Scholar',
    image: personM9,
    feedback: `From verification to voting, the process was flawless. ElectRa is exactly what modern democracy needs.`,
  },
  {
    name: 'Ananya Verma',
    role: 'Entrepreneur',
    image: personF8,
    feedback: `It’s great to see technology simplify elections. I felt empowered and secure while voting on ElectRa.`,
  },
  {
    name: 'Karan Patel',
    role: 'Government Employee',
    image: personM7,
    feedback: `No travel, no queue. Just a smooth voting experience. ElectRa makes civic duties simple.`,
  },
  {
    name: 'Neha Mehta',
    role: 'Social Worker',
    image: personF10,
    feedback: `The accessibility features blew me away. ElectRa truly includes everyone. Voting felt respectful and inclusive.`,
  },
  {
    name: 'Soham Roy',
    role: 'Startup Founder',
    image: personM9,
    feedback: `Loved the blockchain transparency. Finally, a system where I trust that my vote is counted.`,
  },
  {
    name: 'Devika Sen',
    role: 'Content Creator',
    image: personF5,
    feedback: `I was skeptical at first, but ElectRa changed my mind. It’s secure, fast, and looks amazing.`,
  }
];


const Reviews = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(prev => (prev + 1) % reviewData.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const { name, role, image, feedback } = reviewData[index];

  return (
    <div className="reviews-section">
      <h2 className="reviews-heading">Testimonials</h2>
      <p className="reviews-subheading">
        Real voices from real voters. ElectRa empowers citizens with trust and simplicity.
      </p>

      <div className="testimonial-card slide-in">
        <div className="testimonial-text">
          <h2 className="reviews-heading">Secure. Simple. Seamless Voting.</h2>
          <p><em>"{feedback}"</em></p>
          <div className="testimonial-user">
            <img src={image} alt={name} />
            <div>
              <strong>{name}</strong>
              <div className="user-role">{role}</div>
            </div>
          </div>
        </div>

        <div className="testimonial-image">
          <img src={image} alt={name} />
        </div>
      </div>
    </div>
  );
};

export default Reviews;

import React from 'react';
import './Body.css';

const Body = () => {
  return (
    <section className="hero-section">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-name">Soumyajit Jalua</h1>
            <div className="hero-title">
              <span className="title-item">Assistant Professor</span>
              <span className="separator">•</span>
              <span className="title-item">AI Engineer</span>
            </div>
            <p className="hero-description">
              Passionate educator and AI researcher dedicated to advancing the field of 
              artificial intelligence through innovative research and teaching. Specializing 
              in machine learning, deep learning, and their practical applications in solving 
              real-world problems. Committed to inspiring the next generation of AI professionals 
              and contributing to cutting-edge technological advancements.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary">View Projects</button>
              <button className="btn btn-secondary">Contact Me</button>
            </div>
          </div>
          
          <div className="hero-image">
            <div className="image-wrapper">
              <img 
                src="./Soumyajit_image.jpg" 
                alt="Soumyajit Jalua"
              />
              <div className="image-overlay"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Body;
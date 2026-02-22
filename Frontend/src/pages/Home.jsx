import React from "react";

const Home = () => {
  return (
    <section className="hero">
      {/* Hero Section */}
      <div className="hero-content">
        <div className="hero-text">
          <h1>Transform Your Business with Our Solutions</h1>
          <p>
            Powerful, intuitive tools designed to help you succeed in today's
            competitive landscape. Join thousands of satisfied customers
            worldwide.
          </p>
          <div className="hero-buttons">
            <button className="btn-primary">Get Started Free</button>
            <button className="btn-secondary">Learn More</button>
          </div>
        </div>
        <div className="hero-visual">
          <div className="floating-card card-1">
            <span className="card-icon">📊</span>
            <h4>Analytics Dashboard</h4>
          </div>
          <div className="floating-card card-2">
            <span className="card-icon">📱</span>
            <h4>Mobile App</h4>
          </div>
          <div className="floating-card card-3">
            <span className="card-icon">💬</span>
            <h4>Team Chat</h4>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <div className="arrow"></div>
      </div>
    </section>
  );
};

export default Home;

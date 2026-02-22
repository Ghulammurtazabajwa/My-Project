import React from 'react';

const About = () => {
  return (
    <>
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-content">
          <h1>About Our Company</h1>
          <p>We're a team of passionate individuals dedicated to creating exceptional digital experiences</p>
        </div>
      </section>

      {/* Story Section */}
      <section className="about-story">
        <div className="container">
          <div className="story-content">
            <div className="story-text">
              <h2>Our Story</h2>
              <p>
                Founded in 2018, our company began as a small startup with a big vision: to make technology 
                accessible and beneficial for everyone. What started as a team of three in a garage has grown 
                into a diverse group of talented professionals working together to create innovative solutions.
              </p>
              <p>
                Over the years, we've helped businesses of all sizes transform their digital presence, 
                streamline operations, and connect with their audiences in meaningful ways. Our commitment 
                to excellence and customer satisfaction has been the driving force behind our growth.
              </p>
              <p>
                Today, we continue to evolve and adapt to the changing technological landscape, always 
                staying true to our core values and our mission to deliver exceptional value to our clients.
              </p>
            </div>
            <div className="story-image">
              <img 
                src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60" 
                alt="Our team collaborating" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta">
        <div className="container">
          <h2>Ready to Work With Us?</h2>
          <p>Let's discuss how we can help you achieve your goals</p>
          <div className="cta-buttons">
            <button className="btn-primary">Get in Touch</button>
            <button className="btn-secondary">View Our Work</button>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
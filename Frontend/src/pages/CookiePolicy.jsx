import React, { useState, useEffect } from 'react';

const CookiePolicy = () => {
  const [activeSection, setActiveSection] = useState('introduction');
  const [cookiePreferences, setCookiePreferences] = useState({
    necessary: true, // Always enabled
    analytics: false,
    marketing: false,
    preferences: false,
    functional: false
  });
  const [showPreferencesModal, setShowPreferencesModal] = useState(false);
  const [showBanner, setShowBanner] = useState(false);

  // Check if user has already made cookie choices
  useEffect(() => {
    const cookieConsent = localStorage.getItem('cookieConsent');
    if (!cookieConsent) {
      setShowBanner(true);
    } else {
      const preferences = JSON.parse(cookieConsent);
      setCookiePreferences(preferences);
    }
  }, []);

  const sections = [
    { id: 'introduction', title: 'Introduction' },
    { id: 'what-are-cookies', title: 'What Are Cookies?' },
    { id: 'types-of-cookies', title: 'Types of Cookies We Use' },
    { id: 'purpose-cookies', title: 'Purpose of Cookies' },
    { id: 'third-party-cookies', title: 'Third-Party Cookies' },
    { id: 'managing-cookies', title: 'Managing Cookies' },
    { id: 'updates', title: 'Policy Updates' },
    { id: 'contact', title: 'Contact Us' }
  ];

  const cookieTypes = [
    {
      id: 'necessary',
      name: 'Necessary Cookies',
      description: 'Essential for the website to function properly. These cookies cannot be disabled.',
      alwaysEnabled: true
    },
    {
      id: 'analytics',
      name: 'Analytics Cookies',
      description: 'Help us understand how visitors interact with our website through anonymous data collection.'
    },
    {
      id: 'marketing',
      name: 'Marketing Cookies',
      description: 'Used to track visitors across websites to display relevant advertisements.'
    },
    {
      id: 'preferences',
      name: 'Preferences Cookies',
      description: 'Allow the website to remember choices you make and provide enhanced features.'
    },
    {
      id: 'functional',
      name: 'Functional Cookies',
      description: 'Enable additional functionality like video playback and social media features.'
    }
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCookieToggle = (cookieType) => {
    if (cookieType === 'necessary') return; // Cannot disable necessary cookies
    
    setCookiePreferences(prev => ({
      ...prev,
      [cookieType]: !prev[cookieType]
    }));
  };

  const saveCookiePreferences = () => {
    localStorage.setItem('cookieConsent', JSON.stringify(cookiePreferences));
    setShowPreferencesModal(false);
    setShowBanner(false);
    
    // In a real application, you would also set the actual cookies here
    // based on the user's preferences
    console.log('Cookie preferences saved:', cookiePreferences);
  };

  const acceptAllCookies = () => {
    const allAccepted = {
      necessary: true,
      analytics: true,
      marketing: true,
      preferences: true,
      functional: true
    };
    setCookiePreferences(allAccepted);
    localStorage.setItem('cookieConsent', JSON.stringify(allAccepted));
    setShowBanner(false);
  };

  const rejectAllCookies = () => {
    const onlyNecessary = {
      necessary: true,
      analytics: false,
      marketing: false,
      preferences: false,
      functional: false
    };
    setCookiePreferences(onlyNecessary);
    localStorage.setItem('cookieConsent', JSON.stringify(onlyNecessary));
    setShowBanner(false);
  };

  return (
    <section className="main-container">
      {/* Cookie Banner */}
      {showBanner && (
        <div className="cookie-banner">
          <div className="banner-content">
            <h3>We use cookies</h3>
            <p>
              We use cookies to enhance your browsing experience, serve personalized content, and analyze our traffic. 
              By clicking "Accept All", you consent to our use of cookies. You can manage your preferences at any time.
            </p>
            <div className="banner-actions">
              <button className="btn-preferences" onClick={() => setShowPreferencesModal(true)}>
                Preferences
              </button>
              <button className="btn-reject" onClick={rejectAllCookies}>
                Reject All
              </button>
              <button className="btn-accept" onClick={acceptAllCookies}>
                Accept All
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Cookie Preferences Modal */}
      {showPreferencesModal && (
        <div className="cookie-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Cookie Preferences</h2>
              <button className="close-btn" onClick={() => setShowPreferencesModal(false)}>
                &times;
              </button>
            </div>
            <div className="modal-body">
              <p>Select the types of cookies you want to allow. Necessary cookies are always enabled.</p>
              
              {cookieTypes.map(cookie => (
                <div key={cookie.id} className="cookie-option">
                  <div className="cookie-info">
                    <h4>{cookie.name}</h4>
                    <p>{cookie.description}</p>
                  </div>
                  <label className="switch">
                    <input
                      type="checkbox"
                      checked={cookiePreferences[cookie.id]}
                      onChange={() => handleCookieToggle(cookie.id)}
                      disabled={cookie.alwaysEnabled}
                    />
                    <span className="slider round"></span>
                  </label>
                </div>
              ))}
            </div>
            <div className="modal-footer">
              <button className="btn-cancel" onClick={() => setShowPreferencesModal(false)}>
                Cancel
              </button>
              <button className="btn-save" onClick={saveCookiePreferences}>
                Save Preferences
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="container">
        <div className="baner-header">
          <h1>Cookie Policy</h1>
          <p className="last-updated">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <button className="manage-cookies-btn" onClick={() => setShowPreferencesModal(true)}>
            Manage Cookie Preferences
          </button>
        </div>

        <div className="main-content">
          {/* Table of Contents */}
          <div className="table-of-contents">
            <h3>Table of Contents</h3>
            <ul>
              {sections.map(section => (
                <li key={section.id}>
                  <button 
                    className={activeSection === section.id ? 'active' : ''}
                    onClick={() => scrollToSection(section.id)}
                  >
                    {section.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Policy Content */}
          <div className="main-text">
            <section id="introduction" className="text-section">
              <h2>1. Introduction</h2>
              <p>This Cookie Policy explains how our website uses cookies and similar technologies to recognize you when you visit our website. It explains what these technologies are and why we use them, as well as your rights to control our use of them.</p>
              <p>In some cases, we may use cookies to collect personal information, or that becomes personal information if we combine it with other information.</p>
            </section>

            <section id="what-are-cookies" className="text-section">
              <h2>2. What Are Cookies?</h2>
              <p>Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners to make their websites work, or to work more efficiently, as well as to provide reporting information.</p>
              
              <p>Cookies set by the website owner are called "first-party cookies." Cookies set by parties other than the website owner are called "third-party cookies." Third-party cookies enable third-party features or functionality to be provided on or through the website (e.g., advertising, interactive content, and analytics).</p>
            </section>

            <section id="types-of-cookies" className="text-section">
              <h2>3. Types of Cookies We Use</h2>
              <p>Our website uses the following types of cookies:</p>
              
              <div className="cookies-list">
                {cookieTypes.map(cookie => (
                  <div key={cookie.id} className="cookie-type-card">
                    <h4>{cookie.name}</h4>
                    <p>{cookie.description}</p>
                    <div className="cookie-status">
                      <span className={`status ${cookiePreferences[cookie.id] ? 'enabled' : 'disabled'}`}>
                        {cookiePreferences[cookie.id] ? 'Enabled' : 'Disabled'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section id="purpose-cookies" className="text-section">
              <h2>4. Purpose of Cookies</h2>
              <p>The specific types of first- and third-party cookies served through our website and the purposes they perform are described in the table below:</p>
              
              <div className="cookies-table">
                <div className="table-header">
                  <span>Cookie Type</span>
                  <span>Purpose</span>
                  <span>Duration</span>
                </div>
                <div className="table-row">
                  <span>Authentication</span>
                  <span>To identify you when you visit our website and authenticate you</span>
                  <span>Session</span>
                </div>
                <div className="table-row">
                  <span>Security</span>
                  <span>To protect user accounts from unauthorized access</span>
                  <span>24 hours</span>
                </div>
                <div className="table-row">
                  <span>Analytics</span>
                  <span>To understand how visitors interact with our website</span>
                  <span>2 years</span>
                </div>
                <div className="table-row">
                  <span>Advertising</span>
                  <span>To display relevant advertisements to you</span>
                  <span>90 days</span>
                </div>
                <div className="table-row">
                  <span>Preferences</span>
                  <span>To remember your preferences and settings</span>
                  <span>1 year</span>
                </div>
              </div>
            </section>

            <section id="third-party-cookies" className="text-section">
              <h2>5. Third-Party Cookies</h2>
              <p>In addition to our own cookies, we may also use various third-party cookies to report usage statistics of the website, deliver advertisements on and through the website, and so on.</p>
              
              <h3>5.1. Google Analytics</h3>
              <p>We use Google Analytics to collect information about how visitors use our website. The cookies collect information in an anonymous form, including the number of visitors to the website, where visitors have come to the website from, and the pages they visited.</p>
              
              <h3>5.2. Social Media Cookies</h3>
              <p>We may use social media buttons and/or plugins on this website that allow you to connect with your social network in various ways. For these to work, social media sites such as Facebook and Twitter will set cookies through our site which may be used to enhance your profile on their site or contribute to the data they hold for various purposes outlined in their respective privacy policies.</p>
            </section>

            <section id="managing-cookies" className="text-section">
              <h2>6. Managing Cookies</h2>
              <p>You have the right to decide whether to accept or reject cookies. You can exercise your cookie preferences by clicking on the appropriate opt-out links provided in the cookie table above.</p>
              
              <h3>6.1. Browser Controls</h3>
              <p>You can set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website though your access to some functionality and areas of our website may be restricted.</p>
              
              <h3>6.2. How to Manage Cookies in Different Browsers</h3>
              <ul>
                <li><strong>Google Chrome:</strong> Settings → Advanced → Privacy and security → Content settings → Cookies</li>
                <li><strong>Mozilla Firefox:</strong> Options → Privacy & Security → Cookies and Site Data</li>
                <li><strong>Safari:</strong> Preferences → Privacy → Cookies and website data</li>
                <li><strong>Microsoft Edge:</strong> Settings → Privacy and services → Cookies</li>
              </ul>
              
              <h3>6.3. Interest-Based Advertising</h3>
              <p>To opt out of interest-based advertising by advertisers on our website, visit <a href="http://www.aboutads.info/choices/" target="_blank" rel="noopener noreferrer">http://www.aboutads.info/choices/</a>.</p>
            </section>

            <section id="updates" className="text-section">
              <h2>7. Policy Updates</h2>
              <p>We may update this Cookie Policy from time to time to reflect changes to the cookies we use or for other operational, legal, or regulatory reasons. Please therefore re-visit this Cookie Policy regularly to stay informed about our use of cookies and related technologies.</p>
              
              <p>The date at the top of this Cookie Policy indicates when it was last updated.</p>
            </section>

            <section id="contact" className="text-section">
              <h2>8. Contact Us</h2>
              <p>If you have any questions about our use of cookies or other technologies, please contact us:</p>
              
              <div className="contact-info">
                <p><strong>Email:</strong> privacy@company.com</p>
                <p><strong>Address:</strong> 123 Privacy Street, Data Protection City, DP 12345</p>
                <p><strong>Phone:</strong> (555) 123-PRIVACY</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CookiePolicy;
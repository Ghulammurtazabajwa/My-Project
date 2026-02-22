import React, { useState } from 'react';

const PrivacyPolicy = () => {
  const [activeSection, setActiveSection] = useState('introduction');

  const sections = [
    { id: 'introduction', title: 'Introduction' },
    { id: 'data-collection', title: 'Data Collection' },
    { id: 'data-usage', title: 'Data Usage' },
    { id: 'data-protection', title: 'Data Protection' },
    { id: 'cookies', title: 'Cookies' },
    { id: 'rights', title: 'Your Rights' },
    { id: 'changes', title: 'Policy Changes' },
    { id: 'contact', title: 'Contact Us' }
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="main-container">
      <div className="container">
        <div className="baner-header">
          <h1>Privacy Policy</h1>
          <p className="last-updated">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <p className="terms-intro">
            Please read these Privacy Policy carefully before using our website, application, or services.
          </p>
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
              <h2>Introduction</h2>
              <p>Welcome to our Privacy Policy. Your privacy is critically important to us. This privacy policy document outlines the types of personal information that is received and collected by our website and how it is used.</p>
              <p>We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us.</p>
            </section>

            <section id="data-collection" className="text-section">
              <h2>Information We Collect</h2>
              <p>We collect personal information that you voluntarily provide to us when you register on the website, express an interest in obtaining information about us or our products and services, when you participate in activities on the website, or otherwise when you contact us.</p>
              
              <h3>Personal Information You Disclose to Us</h3>
              <p>We may collect the following personal information that you provide to us:</p>
              <ul>
                <li><strong>Name and Contact Data:</strong> Your first and last name, email address, postal address, phone number, and other similar contact data.</li>
                <li><strong>Credentials:</strong> Passwords, password hints, and similar security information used for authentication and account access.</li>
                <li><strong>Payment Information:</strong> Data necessary to process your payment if you make purchases, such as your payment instrument number (such as a credit card number), and the security code associated with your payment instrument.</li>
                <li><strong>Other Information:</strong> Any other information you choose to provide, such as preferences, feedback, survey responses, etc.</li>
              </ul>

              <h3>Information Automatically Collected</h3>
              <p>We automatically collect certain information when you visit, use, or navigate the website. This information does not reveal your specific identity but may include device and usage information, such as:</p>
              <ul>
                <li>IP address</li>
                <li>Browser and device characteristics</li>
                <li>Operating system</li>
                <li>Referring URLs</li>
                <li>Device name</li>
                <li>Country location</li>
                <li>Information about how and when you use our website</li>
              </ul>
            </section>

            <section id="data-usage" className="text-section">
              <h2>How We Use Your Information</h2>
              <p>We use personal information collected via our website for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.</p>
              
              <p>We use the information we collect or receive:</p>
              <ul>
                <li><strong>To facilitate account creation and logon process:</strong> If you choose to link your account with us to a third-party account, we use the information you allowed us to collect from those third parties to facilitate account creation and logon process.</li>
                <li><strong>To send you marketing and promotional communications:</strong> We and/or our third-party marketing partners may use the personal information you send to us for our marketing purposes, if this is in accordance with your marketing preferences.</li>
                <li><strong>To send administrative information to you:</strong> We may use your personal information to send you product, service, and new feature information and/or information about changes to our terms, conditions, and policies.</li>
                <li><strong>To protect our Services:</strong> We may use your information as part of our efforts to keep our website safe and secure (for example, for fraud monitoring and prevention).</li>
                <li><strong>To enforce our terms, conditions, and policies:</strong> For business purposes, to comply with legal and regulatory requirements, or in connection with our contract.</li>
                <li><strong>To respond to legal requests and prevent harm:</strong> If we receive a subpoena or other legal request, we may need to inspect the data we hold to determine how to respond.</li>
              </ul>
            </section>

            <section id="data-protection" className="text-section">
              <h2>How We Protect Your Information</h2>
              <p>We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, please also remember that we cannot guarantee that the internet itself is 100% secure.</p>
              
              <p>Although we will do our best to protect your personal information, transmission of personal information to and from our website is at your own risk. You should only access the website within a secure environment.</p>
              
              <h3>Data Retention</h3>
              <p>We will only keep your personal information for as long as it is necessary for the purposes set out in this privacy policy, unless a longer retention period is required or permitted by law (such as tax, accounting, or other legal requirements).</p>
            </section>

            <section id="cookies" className="text-section">
              <h2>Cookies and Similar Technologies</h2>
              <p>We use cookies and similar tracking technologies to track the activity on our website and hold certain information. Cookies are files with a small amount of data which may include an anonymous unique identifier.</p>
              
              <p>Types of cookies we use:</p>
              <ul>
                <li><strong>Essential Cookies:</strong> Necessary for the operation of our website. They include, for example, cookies that enable you to log into secure areas of our website.</li>
                <li><strong>Analytical/Performance Cookies:</strong> Allow us to recognize and count the number of visitors and to see how visitors move around our website when they are using it.</li>
                <li><strong>Functionality Cookies:</strong> Used to recognize you when you return to our website. This enables us to personalize our content for you, greet you by name, and remember your preferences.</li>
                <li><strong>Targeting Cookies:</strong> These cookies record your visit to our website, the pages you have visited, and the links you have followed.</li>
              </ul>
              
              <p>You can set your browser to refuse all or some browser cookies, or to alert you when websites set or access cookies. If you disable or refuse cookies, please note that some parts of this website may become inaccessible or not function properly.</p>
            </section>

            <section id="rights" className="text-section">
              <h2>Your Privacy Rights</h2>
              <p>Depending on your location, you may have the following rights regarding your personal information:</p>
              
              <ul>
                <li><strong>The right to access:</strong> You have the right to request copies of your personal data.</li>
                <li><strong>The right to rectification:</strong> You have the right to request that we correct any information you believe is inaccurate.</li>
                <li><strong>The right to erasure:</strong> You have the right to request that we erase your personal data, under certain conditions.</li>
                <li><strong>The right to restrict processing:</strong> You have the right to request that we restrict the processing of your personal data, under certain conditions.</li>
                <li><strong>The right to object to processing:</strong> You have the right to object to our processing of your personal data, under certain conditions.</li>
                <li><strong>The right to data portability:</strong> You have the right to request that we transfer the data that we have collected to another organization, or directly to you, under certain conditions.</li>
              </ul>
              
              <p>If you make a request, we have one month to respond to you. If you would like to exercise any of these rights, please contact us at the email address provided in the "Contact Us" section.</p>
            </section>

            <section id="changes" className="text-section">
              <h2>Changes to This Privacy Policy</h2>
              <p>We may update our privacy policy from time to time. We will notify you of any changes by posting the new privacy policy on this page and updating the "Last Updated" date at the top of this privacy policy.</p>
              
              <p>You are advised to review this privacy policy periodically for any changes. Changes to this privacy policy are effective when they are posted on this page.</p>
            </section>

            <section id="contact" className="text-section">
              <h2>Contact Us</h2>
              <p>If you have any questions or concerns about this privacy policy or our data practices, please contact us:</p>
              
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

export default PrivacyPolicy;
import React, { useState } from 'react';

const TermsOfService = () => {
  const [activeSection, setActiveSection] = useState('introduction');
  const [accepted, setAccepted] = useState(false);

  const sections = [
    { id: 'introduction', title: 'Introduction' },
    { id: 'definitions', title: 'Definitions' },
    { id: 'account-terms', title: 'Account Terms' },
    { id: 'user-responsibilities', title: 'User Responsibilities' },
    { id: 'intellectual-property', title: 'Intellectual Property' },
    { id: 'payment-terms', title: 'Payment Terms' },
    { id: 'termination', title: 'Termination' },
    { id: 'disclaimer', title: 'Disclaimer' },
    { id: 'limitation-liability', title: 'Limitation of Liability' },
    { id: 'governing-law', title: 'Governing Law' },
    { id: 'changes', title: 'Changes to Terms' },
    { id: 'contact', title: 'Contact Information' }
  ];

  const scrollToSection = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleAccept = () => {
    setAccepted(true);
    // In a real application, you would typically:
    // 1. Store acceptance in database
    // 2. Redirect user or update application state
    alert('Thank you for accepting our Terms of Service!');
  };

  return (
    <section className="main-container">
      <div className="container">
        <div className="baner-header">
          <h1>Terms of Service</h1>
          <p className="last-updated">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          <p className="terms-intro">
            Please read these Terms of Service carefully before using our website, application, or services.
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

          {/* Terms Content */}
          <div className="main-text">
            <section id="introduction" className="text-section">
              <h2>1. Introduction</h2>
              <p>Welcome to our Terms of Service. These terms govern your use of our website, applications, and services. By accessing or using our services, you agree to be bound by these terms and our Privacy Policy.</p>
              <p>These Terms of Service constitute a legally binding agreement between you and our company. If you are entering into this agreement on behalf of a company or other legal entity, you represent that you have the authority to bind such entity to these terms.</p>
            </section>

            <section id="definitions" className="text-section">
              <h2>2. Definitions</h2>
              <p>Throughout these Terms of Service, certain terms have specific meanings:</p>
              <ul>
                <li><strong>"Service"</strong> refers to the website, applications, and services provided by our company.</li>
                <li><strong>"User"</strong> refers to any individual or entity that accesses or uses our Service.</li>
                <li><strong>"Content"</strong> refers to text, images, videos, audio, or other materials available through the Service.</li>
                <li><strong>"Account"</strong> refers to your personalized access to our Service.</li>
                <li><strong>"Subscription"</strong> refers to a paid plan for accessing premium features of our Service.</li>
              </ul>
            </section>

            <section id="account-terms" className="text-section">
              <h2>3. Account Terms</h2>
              <h3>3.1. Account Creation</h3>
              <p>To access certain features of our Service, you must create an account. You agree to provide accurate, current, and complete information during the registration process.</p>
              
              <h3>3.2. Account Security</h3>
              <p>You are responsible for safeguarding your account credentials and for any activities or actions under your account. You agree to notify us immediately of any unauthorized use of your account.</p>
              
              <h3>3.3. Account Eligibility</h3>
              <p>You must be at least 18 years old to use our Service. By using our Service, you represent and warrant that you meet this age requirement.</p>
            </section>

            <section id="user-responsibilities" className="text-section">
              <h2>4. User Responsibilities</h2>
              <h3>4.1. Acceptable Use</h3>
              <p>You agree to use our Service only for lawful purposes and in accordance with these Terms. You agree not to use our Service:</p>
              <ul>
                <li>In any way that violates any applicable federal, state, local, or international law or regulation</li>
                <li>To transmit, or procure the sending of, any advertising or promotional material</li>
                <li>To impersonate or attempt to impersonate the company, a company employee, another user, or any other person or entity</li>
                <li>To engage in any other conduct that restricts or inhibits anyone's use or enjoyment of the Service</li>
              </ul>
              
              <h3>4.2. Prohibited Activities</h3>
              <p>You are prohibited from:</p>
              <ul>
                <li>Using any robot, spider, or other automatic device, process, or means to access the Service</li>
                <li>Introducing any viruses, Trojan horses, worms, logic bombs, or other material that is malicious or technologically harmful</li>
                <li>Attempting to gain unauthorized access to, interfere with, damage, or disrupt any parts of the Service</li>
                <li>Attacking the Service via a denial-of-service attack or a distributed denial-of-service attack</li>
              </ul>
            </section>

            <section id="intellectual-property" className="text-section">
              <h2>5. Intellectual Property Rights</h2>
              <h3>5.1. Our Content</h3>
              <p>The Service and its original content, features, and functionality are and will remain the exclusive property of our company and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries.</p>
              
              <h3>5.2. Your Content</h3>
              <p>You retain all rights to any content you submit, post, or display on or through the Service. By submitting content, you grant us a worldwide, non-exclusive, royalty-free license to use, reproduce, modify, and display such content.</p>
              
              <h3>5.3. Copyright Complaints</h3>
              <p>We respect the intellectual property rights of others. If you believe that your work has been copied in a way that constitutes copyright infringement, please contact us at legal@company.com.</p>
            </section>

            <section id="payment-terms" className="text-section">
              <h2>6. Payment Terms</h2>
              <h3>6.1. Fees</h3>
              <p>Certain features of the Service may require payment of fees. You agree to pay all applicable fees as described on the Service.</p>
              
              <h3>6.2. Billing</h3>
              <p>Fees are billed in advance on a recurring basis (monthly or annually). Your subscription will automatically renew at the end of each billing cycle unless you cancel.</p>
              
              <h3>6.3. Refunds</h3>
              <p>All fees are non-refundable except as required by law or as otherwise specifically permitted in our refund policy.</p>
            </section>

            <section id="termination" className="text-section">
              <h2>7. Termination</h2>
              <p>We may terminate or suspend your account and access to the Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>
              <p>Upon termination, your right to use the Service will immediately cease. If you wish to terminate your account, you may simply discontinue using the Service.</p>
            </section>

            <section id="disclaimer" className="text-section">
              <h2>8. Disclaimer of Warranties</h2>
              <p>THE SERVICE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS WITHOUT ANY WARRANTIES OF ANY KIND. WE EXPRESSLY DISCLAIM ALL WARRANTIES, WHETHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT.</p>
              <p>WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, SECURE, OR ERROR-FREE, THAT DEFECTS WILL BE CORRECTED, OR THAT THE SERVICE IS FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS.</p>
            </section>

            <section id="limitation-liability" className="text-section">
              <h2>9. Limitation of Liability</h2>
              <p>IN NO EVENT SHALL WE BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO LOSS OF PROFITS, DATA, USE, GOODWILL, OR OTHER INTANGIBLE LOSSES, RESULTING FROM:</p>
              <ul>
                <li>YOUR ACCESS TO OR USE OF OR INABILITY TO ACCESS OR USE THE SERVICE</li>
                <li>ANY CONDUCT OR CONTENT OF ANY THIRD PARTY ON THE SERVICE</li>
                <li>ANY CONTENT OBTAINED FROM THE SERVICE</li>
                <li>UNAUTHORIZED ACCESS, USE, OR ALTERATION OF YOUR TRANSMISSIONS OR CONTENT</li>
              </ul>
            </section>

            <section id="governing-law" className="text-section">
              <h2>10. Governing Law</h2>
              <p>These Terms shall be governed by and construed in accordance with the laws of the State of California, without regard to its conflict of law provisions.</p>
              <p>Any legal action or proceeding arising under these Terms will be brought exclusively in the federal or state courts located in San Francisco County, California, and the parties hereby consent to personal jurisdiction and venue in such courts.</p>
            </section>

            <section id="changes" className="text-section">
              <h2>11. Changes to Terms</h2>
              <p>We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days' notice prior to any new terms taking effect.</p>
              <p>By continuing to access or use our Service after any revisions become effective, you agree to be bound by the revised terms. If you do not agree to the new terms, you are no longer authorized to use the Service.</p>
            </section>

            <section id="contact" className="text-section">
              <h2>12. Contact Information</h2>
              <p>If you have any questions about these Terms of Service, please contact us:</p>
              <div className="contact-info">
                <p><strong>Email:</strong> legal@company.com</p>
                <p><strong>Address:</strong> 123 Legal Avenue, San Francisco, CA 94102</p>
                <p><strong>Phone:</strong> (555) 123-LEGAL</p>
              </div>
            </section>

            {/* Acceptance Section */}
            <div className="acceptance-section">
              <div className="acceptance-box">
                <h3>Acceptance of Terms</h3>
                <p>By checking this box, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.</p>
                <div className="acceptance-controls">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={accepted}
                      onChange={(e) => setAccepted(e.target.checked)}
                    />
                    <span className="checkmark"></span>
                    I accept the Terms of Service
                  </label>
                  <button 
                    className="accept-button"
                    onClick={handleAccept}
                    disabled={!accepted}
                  >
                    Continue
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    {/* </div> */}
    </section>
  );
};

export default TermsOfService;
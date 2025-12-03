import React, { useState } from 'react';
import './App.css';

export default function DesignAssistantLanding() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="app">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <h1 className="hero-title">
                Your AI-Powered{' '}
                <span className="gradient-text">Design</span>{' '}
                Assistant
              </h1>
              <p className="hero-description">
                Unlock your creative potential. Seamlessly generate, customize,
                and perfect your AI-generated designs with the magic of technology.
              </p>
              <div className="button-group">
                <button className="btn-primary">Get Started</button>
                <button className="btn-secondary">More Templates</button>
              </div>
            </div>
            <div className="hero-visual">
              <div className="gradient-orb"></div>
            </div>
          </div>
        </div>

        {/* Logo Section */}
        <div className="container logo-section">
          <div className="logo-grid">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="logo-item">
                <div className="logo-icon"></div>
                <span>LogoIpsum</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">
            Unleash Your <span className="gradient-text">Creativity</span>
          </h2>
          <p className="section-description">
            Discover how our AI-Powered Design Assistant transforms your ideas into stunning
            designs effortlessly. Follow these simple steps to turn your vision into reality.
          </p>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                  <polyline points="17 8 12 3 7 8"></polyline>
                  <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
              </div>
              <h3>Upload Brief</h3>
              <p>Share your project details and AI group briefs.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
              </div>
              <h3>Generate Designs</h3>
              <p>Watch as our AI crafts unique design ideas tailored to you.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M15 4V2M15 16v-2M8 9h8M9 20l3-3 3 3M15 4C17.2091 4 19 5.79086 19 8C19 10.2091 17.2091 12 15 12C12.7909 12 11 10.2091 11 8C11 5.79086 12.7909 4 15 4Z"></path>
                </svg>
              </div>
              <h3>Refine Creation</h3>
              <p>Perfect your chosen concept with easy-to-use AI tools.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="pricing-section">
        <div className="container">
          <h2 className="section-title">
            Affordable Plans for <span className="gradient-text">Every Need</span>
          </h2>
          <p className="section-description">
            Choose the perfect plan for your design projects, from startups to enterprises. Our
            flexible pricing adapts to your needs and tools, ensuring you get the most out
            of our AI-powered design assistant.
          </p>

          {/* Toggle */}
          <div className="pricing-toggle">
            <span className={!isYearly ? 'active' : ''}>Monthly</span>
            <button 
              className={`toggle-btn ${isYearly ? 'yearly' : ''}`}
              onClick={() => setIsYearly(!isYearly)}
            >
              <div className="toggle-slider"></div>
            </button>
            <span className={isYearly ? 'active' : ''}>Yearly</span>
          </div>

          <div className="pricing-grid">
            {/* Free Plan */}
            <div className="pricing-card">
              <div className="plan-type">STARTER</div>
              <div className="plan-price">$0/m</div>
              <div className="plan-billing">Free Forever</div>
              <ul className="plan-features">
                <li><span className="check">✓</span>Basic AI-generated designs</li>
                <li><span className="check">✓</span>Access to standard tools</li>
                <li><span className="check">✓</span>Community forum support</li>
                <li><span className="check">✓</span>5 projects per month</li>
              </ul>
              <button className="btn-plan">Get Started</button>
            </div>

            {/* Pro Plan */}
            <div className="pricing-card featured">
              <div className="plan-type">PRO</div>
              <div className="plan-price">$14.99/m</div>
              <div className="plan-billing">Billed Monthly</div>
              <ul className="plan-features">
                <li><span className="check">✓</span>Advanced AI-generated designs</li>
                <li><span className="check">✓</span>Full access to customization tools</li>
                <li><span className="check">✓</span>Priority customer support</li>
                <li><span className="check">✓</span>Unlimited projects</li>
                <li><span className="check">✓</span>Real-time collaboration</li>
                <li><span className="check">✓</span>Priority email support</li>
              </ul>
              <button className="btn-plan primary">Get Started</button>
            </div>

            {/* Enterprise Plan */}
            <div className="pricing-card">
              <div className="plan-type">ENTERPRISE</div>
              <div className="plan-price">$29.99/m</div>
              <div className="plan-billing">Billed Monthly</div>
              <ul className="plan-features">
                <li><span className="check">✓</span>All features included in Pro Plan</li>
                <li><span className="check">✓</span>Dedicated account manager</li>
                <li><span className="check">✓</span>Custom AI model training</li>
                <li><span className="check">✓</span>Onboarding and training sessions</li>
                <li><span className="check">✓</span>24/7 priority support</li>
                <li><span className="check">✓</span>Advanced analytics and reporting</li>
                <li><span className="check">✓</span>Secure cloud storage</li>
              </ul>
              <button className="btn-plan">Get Started</button>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="blog-section">
        <div className="container">
          <h2 className="section-title">
            Stay Inspired with Our Latest{' '}
            <span className="gradient-text">Insights</span>
          </h2>
          <p className="section-description">
            Dive into our blog for the latest trends, tips, and insights in the world of design and AI
            technology. Whether you're looking for inspiration, tutorials, or industry news, our articles
            are crafted to keep you informed.
          </p>

          <div className="blog-grid">
            <div className="blog-card">
              <div className="blog-image gradient-1"></div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span>Apr 8, 2022</span>
                  <span>4 min read</span>
                </div>
                <h3>Starting and Growing a Career in Web Design</h3>
              </div>
            </div>

            <div className="blog-card">
              <div className="blog-image gradient-2"></div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span>Mar 15, 2022</span>
                  <span>5 min read</span>
                </div>
                <h3>Create a Landing Page That Performs Great</h3>
              </div>
            </div>

            <div className="blog-card">
              <div className="blog-image gradient-3"></div>
              <div className="blog-content">
                <div className="blog-meta">
                  <span>Feb 28, 2022</span>
                  <span>7 min read</span>
                </div>
                <h3>How Can Designers Prepare for the Future?</h3>
              </div>
            </div>
          </div>

          <div className="blog-cta">
            <button className="btn-primary">Read More</button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <div className="cta-content">
              <h2>
                Start Your Design{' '}
                <span className="gradient-text">Journey</span>{' '}
                Today
              </h2>
              <p>
                Sign up now and experience the power of AI-driven design without any commitment.
              </p>
              <button className="btn-primary">Get Started Now</button>
            </div>
            <div className="cta-visual">
              <div className="gradient-orb"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© 2024 AI Design Assistant. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
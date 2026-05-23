import React from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowRight, Bot, BarChart3, Bolt, CheckCircle2, CircleDollarSign, Menu, MousePointerClick, Play, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import { motion } from 'framer-motion';
import './styles.css';

const features = [
  {
    icon: Bolt,
    title: 'Lead Capture',
    copy: 'Capture leads from your website, ads, forms, and landing pages in one clean system.'
  },
  {
    icon: Bot,
    title: 'Smart Follow-Ups',
    copy: 'AI-powered follow-up sequences that engage prospects at the exact right time.'
  },
  {
    icon: BarChart3,
    title: 'Real-Time Insights',
    copy: 'Track source performance, lead behavior, conversion activity, and pipeline movement.'
  },
  {
    icon: CircleDollarSign,
    title: 'Close More Deals',
    copy: 'Optimize your pipeline and turn more opportunities into booked appointments and revenue.'
  }
];

const benefits = [
  'Respond to new leads instantly',
  'Automate text and email follow-up',
  'See which channels are producing revenue',
  'Keep prospects warm until they are ready',
  'Give your team one operating system for conversion'
];

const industries = ['Real Estate', 'Mortgage', 'Home Services', 'Insurance', 'Dental', 'Fitness', 'Financial Services', 'Local Businesses'];

function App() {
  return (
    <main className="site-shell">
      <section className="hero-section">
        <img className="hero-bg" src="/images/convershun-hero.png" alt="Convershun AI-powered lead conversion dashboard" />
        <div className="hero-overlay" />
        <div className="hero-glow" />

        <header className="navbar">
          <a className="brand" href="#top" aria-label="Convershun home">
            <span className="brand-mark">C</span>
            <span>CONVERSHUN</span>
          </a>
          <nav className="nav-links" aria-label="Primary navigation">
            <a href="#product">Product</a>
            <a href="#features">Features</a>
            <a href="#solutions">Solutions</a>
            <a href="#pricing">Pricing</a>
            <a href="#resources">Resources</a>
          </nav>
          <div className="nav-actions">
            <a className="login-button" href="#login">Log In</a>
            <a className="primary-button small" href="#demo">Get My Free Demo</a>
            <button className="menu-button" aria-label="Open menu"><Menu size={22} /></button>
          </div>
        </header>

        <div id="top" className="hero-content">
          <motion.div
            className="hero-copy"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="eyebrow"><Sparkles size={16} /> AI-Powered Lead Conversion Platform</div>
            <h1>Turn More Leads <span>Into Revenue.</span></h1>
            <p>
              Convershun helps businesses capture, engage, and convert more leads with automated follow-ups, real-time insights, and a conversion system that keeps working after the first click.
            </p>
            <div className="hero-buttons">
              <a className="primary-button" href="#demo">Get My Free Demo <ArrowRight size={19} /></a>
              <a className="secondary-button" href="#how"><span>See How It Works</span><Play size={18} /></a>
            </div>
            <div className="hero-proof-row">
              <div><Bolt size={25} /><strong>Capture More Leads</strong><span>From every channel in real time</span></div>
              <div><Bot size={25} /><strong>Automate Follow-Ups</strong><span>Sequences that nurture and convert</span></div>
              <div><BarChart3 size={25} /><strong>Close More Deals</strong><span>Data-driven insights that help you win</span></div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="logo-strip" aria-label="Trusted business categories">
        <span>Trusted by growing businesses across industries</span>
        <div>Summit Realty</div>
        <div>Ironclad Fitness</div>
        <div>Northstar Construction</div>
        <div>Elevate Dental</div>
        <div>Peak Financial</div>
      </section>

      <section id="features" className="section section-center">
        <div className="section-label">Built to help you grow</div>
        <h2>Everything You Need to Convert More Leads</h2>
        <p className="section-intro">Powerful features. Seamless automation. Real results.</p>
        <div className="feature-grid">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <article className="feature-card" key={feature.title}>
                <Icon size={38} />
                <h3>{feature.title}</h3>
                <p>{feature.copy}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section id="how" className="section split-section">
        <div>
          <div className="section-label">How it works</div>
          <h2>Your lead conversion machine, simplified.</h2>
          <p className="section-intro left">Convershun gives your business the infrastructure to respond faster, nurture better, and convert more opportunities without duct-taping five tools together.</p>
          <ul className="benefit-list">
            {benefits.map((benefit) => <li key={benefit}><CheckCircle2 size={20} /> {benefit}</li>)}
          </ul>
        </div>
        <div className="process-card">
          <div className="process-step"><span>01</span><div><strong>Lead captured</strong><p>Website, ads, form, phone, or landing page.</p></div></div>
          <div className="process-step"><span>02</span><div><strong>Automation starts</strong><p>Follow-up sequences trigger immediately.</p></div></div>
          <div className="process-step"><span>03</span><div><strong>Conversation begins</strong><p>Your prospect gets the right message at the right time.</p></div></div>
          <div className="process-step"><span>04</span><div><strong>Revenue moves</strong><p>Your team sees what to work and what is converting.</p></div></div>
        </div>
      </section>

      <section id="solutions" className="section section-center compact-section">
        <div className="section-label">Solutions</div>
        <h2>Built for service businesses where speed matters.</h2>
        <div className="pill-grid">
          {industries.map((industry) => <span key={industry}>{industry}</span>)}
        </div>
      </section>

      <section className="cta-section" id="demo">
        <div className="cta-card">
          <div className="section-label">Ready when you are</div>
          <h2>Stop chasing leads manually. Build the machine.</h2>
          <p>Get a free demo and see how Convershun can help your business turn more conversations into customers.</p>
          <a className="primary-button" href="mailto:hello@convershun.com?subject=Convershun%20Demo%20Request">Get My Free Demo <MousePointerClick size={19} /></a>
        </div>
      </section>

      <footer className="footer">
        <a className="brand" href="#top"><span className="brand-mark">C</span><span>CONVERSHUN</span></a>
        <div className="footer-links">
          <a href="#product">Product</a>
          <a href="#features">Features</a>
          <a href="#solutions">Solutions</a>
          <a href="#pricing">Pricing</a>
        </div>
        <span className="footer-note"><ShieldCheck size={16} /> Conversion automation for modern businesses.</span>
      </footer>
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);

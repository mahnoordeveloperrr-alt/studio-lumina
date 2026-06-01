// App.jsx
import { useState, useEffect, useRef, useCallback } from 'react';
import './App.css';

// ---------- NAVBAR COMPONENT ----------
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeMobile = () => {
    setMobileOpen(false);
    document.body.style.overflow = '';
  };

  const toggleMobile = () => {
    setMobileOpen(prev => {
      document.body.style.overflow = !prev ? 'hidden' : '';
      return !prev;
    });
  };

  const scrollTo = (id) => {
    closeMobile();
    const el = document.getElementById(id);
    if (el) {
      const navH = 80;
      window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - navH - 10, behavior: 'smooth' });
    }
  };

  return (
    <>
      <nav className={`main-navbar${scrolled ? ' scrolled' : ''}`}>
        <div className="nav-brand" onClick={() => scrollTo('home')}>Studio Lumina</div>
        <ul className="nav-links">
          <li><a href="#home" onClick={e => { e.preventDefault(); scrollTo('home'); }}>Home</a></li>
          <li><a href="#services" onClick={e => { e.preventDefault(); scrollTo('services'); }}>Services</a></li>
          <li><a href="#about" onClick={e => { e.preventDefault(); scrollTo('about'); }}>About</a></li>
          <li><a href="#portfolio" onClick={e => { e.preventDefault(); scrollTo('portfolio'); }}>Portfolio</a></li>
          <li><a href="#process" onClick={e => { e.preventDefault(); scrollTo('process'); }}>Process</a></li>
        </ul>
        <a href="#contact" className="nav-cta desktop-only" onClick={e => { e.preventDefault(); scrollTo('contact'); }}>Book a Consultation</a>
        <button className={`nav-hamburger${mobileOpen ? ' active' : ''}`} onClick={toggleMobile} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>
      <div className={`mobile-menu${mobileOpen ? ' active' : ''}`}>
        <a href="#home" onClick={e => { e.preventDefault(); scrollTo('home'); }}>Home</a>
        <a href="#services" onClick={e => { e.preventDefault(); scrollTo('services'); }}>Services</a>
        <a href="#about" onClick={e => { e.preventDefault(); scrollTo('about'); }}>About</a>
        <a href="#portfolio" onClick={e => { e.preventDefault(); scrollTo('portfolio'); }}>Portfolio</a>
        <a href="#process" onClick={e => { e.preventDefault(); scrollTo('process'); }}>Process</a>
        <a href="#contact" onClick={e => { e.preventDefault(); scrollTo('contact'); }} style={{ border: '1px solid rgba(255,255,255,0.3)', padding: '12px 28px', borderRadius: '50px' }}>Book a Consultation</a>
      </div>
    </>
  );
};

// ---------- HERO COMPONENT ----------
const Hero = () => {
  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
  };

  return (
    <section className="hero" id="home">
      <div className="vertical-line vl-25" />
      <div className="vertical-line vl-50" />
      <div className="vertical-line vl-75" />
      <div className="bracket left" />
      <div className="bracket right" />
      <div className="content">
        <h1 className="title">
          DESIGN <br /> THAT <span><div className="glow-dot-hero" />INSPIRES</span>
        </h1>
        <div className="bottom-row">
          <div className="small-text">INTERIORS WITH <br /> CHARACTER & <br /> ELEGANCE</div>
          <div className="image-card">
            <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1200&auto=format&fit=crop" alt="Interior design preview" />
          </div>
          <div className="small-text">TAILORED SPACES <br /> THAT REFLECT <br /> YOUR VISION</div>
        </div>
        <div className="scroll-indicator" onClick={() => scrollTo('services')}>Explore Our Work &darr;</div>
      </div>
    </section>
  );
};

// ---------- SERVICES COMPONENT ----------
const servicesData = [
  {
    heading: <>RESIDENTIAL <br /> DESIGN</>,
    desc: 'From private apartments to luxury villas, we create harmonious living spaces that blend comfort with refined aesthetics.',
    smallImg: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1200&auto=format&fit=crop',
    largeImg: 'https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?q=80&w=1600&auto=format&fit=crop',
  },
  {
    heading: <>COMMERCIAL <br /> SPACES</>,
    desc: 'Boutique hotels, restaurants, and offices designed to impress and function flawlessly.',
    smallImg: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200&auto=format&fit=crop',
    largeImg: 'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?q=80&w=1600&auto=format&fit=crop',
  },
  {
    heading: <>FURNITURE <br /> CURATION</>,
    desc: 'We source and custom-design furniture pieces that become the focal point of your interior.',
    smallImg: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?q=80&w=1200&auto=format&fit=crop',
    largeImg: 'https://images.unsplash.com/photo-1538688525198-9b88f6f53126?q=80&w=1600&auto=format&fit=crop',
  },
];

const Services = () => {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);
  const s = servicesData[current];

  const changeService = (dir) => {
    setFading(true);
    setTimeout(() => {
      setCurrent(prev => (prev + dir + servicesData.length) % servicesData.length);
      setFading(false);
    }, 250);
  };

  return (
    <section className="infra-section" id="services">
      <div className="infra-grid">
        <div className="infra-left">
          <div className="section-line" />
          <div className="slide-count">/ 0{current + 1}</div>
          <div className="slider-nav">
            <div className="nav-arrow" onClick={() => changeService(-1)}>&#8249;</div>
            <div className="nav-arrow" onClick={() => changeService(1)}>&#8250;</div>
          </div>
          <h2 className="feature-heading" style={{ opacity: fading ? 0 : 1, transition: 'opacity 0.25s' }}>{s.heading}</h2>
          <p className="feature-desc" style={{ opacity: fading ? 0 : 1, transition: 'opacity 0.25s' }}>{s.desc}</p>
          <div className="bottom-card-row">
            <div className="small-preview">
              <img src={s.smallImg} alt="Service preview" />
            </div>
            <div className="map-btn"><div className="map-btn-text">&#8599;<br />View<br />Portfolio</div></div>
          </div>
        </div>
        <div className="infra-right">
          <div className="infra-title-block">
            <div className="section-tag">[ OUR SERVICES ]</div>
            <h1 className="main-title-lg"><span className="glow-dot-gold">&#10023;</span> Crafting <br /> Exceptional Interiors</h1>
          </div>
          <div className="large-preview">
            <img src={s.largeImg} alt="Service large preview" />
          </div>
        </div>
      </div>
    </section>
  );
};

// ---------- ABOUT COMPONENT ----------
const About = () => {
  const statsRef = useRef(null);
  const [animated, setAnimated] = useState(false);
  const [statValues, setStatValues] = useState({ exp: 0, projects: 0, awards: 0 });

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          setAnimated(true);
          animateValue('exp', 12, 2000, '+');
          animateValue('projects', 240, 2000, '+');
          animateValue('awards', 18, 1800, '');
        }
      },
      { threshold: 0.2 }
    );
    if (statsRef.current) observer.observe(statsRef.current);
    return () => observer.disconnect();
  }, [animated]);

  const animateValue = (key, target, duration, suffix) => {
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const val = Math.floor(p * target);
      setStatValues(prev => ({ ...prev, [key]: val + suffix }));
      if (p < 1) requestAnimationFrame(step);
      else setStatValues(prev => ({ ...prev, [key]: target + suffix }));
    };
    requestAnimationFrame(step);
  };

  return (
    <section className="about-section" id="about">
      <div className="bg-light-orb" />
      <div className="about-grid">
        <div className="about-img-wrapper">
          <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1600&auto=format&fit=crop" alt="Studio workspace" />
        </div>
        <div className="about-content">
          <div>
            <div className="about-top-desc">We believe every space tells a story. Our studio combines <span className="glow-star">&#10023;</span> architectural thinking with bespoke interior design.</div>
            <div className="about-mini-tag">[ ABOUT STUDIO LUMINA ]</div>
            <h1 className="about-main-heading">STUDIO <br /> LUMINA</h1>
            <div className="about-project-desc">Founded in Milan, we specialise in high-end residential and commercial projects. Our approach balances timeless elegance with contemporary functionality, delivering spaces that feel both luxurious and deeply personal.</div>
          </div>
          <div className="video-btn"><div className="video-btn-text">Watch<br />Our Story</div></div>
          <div className="floating-mini-img">
            <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1200&auto=format&fit=crop" alt="Design detail" />
          </div>
        </div>
      </div>
      <div className="stats-grid" ref={statsRef}>
        <div className="phase-box">
          <h2 className="phase-heading">Our Achievements:</h2>
          <div className="progress-group">
            <div className="progress-label">Client Satisfaction</div>
            <div className="progress-track"><div className="progress-fill" style={{ width: animated ? '98%' : '0%' }} /></div>
          </div>
          <div className="progress-group">
            <div className="progress-label">Projects Delivered On Time</div>
            <div className="progress-track"><div className="progress-fill" style={{ width: animated ? '94%' : '0%' }} /></div>
          </div>
        </div>
        <div className="stat-card">
          <div className="card-top-title">Years of Experience</div>
          <div className="big-stat">{statValues.exp || '0+'}</div>
          <div className="card-index-num">[ 01 ]</div>
        </div>
        <div className="stat-card">
          <div className="card-top-title">Completed Projects</div>
          <div className="big-stat">{statValues.projects || '0+'}</div>
          <div className="card-index-num">[ 02 ]</div>
        </div>
        <div className="stat-card">
          <button className="top-arrow-btn">&#8599;</button>
          <div className="card-top-title">Awards & Recognition</div>
          <div className="big-stat">{statValues.awards || '0'}</div>
          <div className="card-index-num">[ 03 ]</div>
        </div>
      </div>
    </section>
  );
};

// ---------- PORTFOLIO COMPONENT ----------
const sliderData = [
  {
    img: 'https://images.unsplash.com/photo-1617103996702-96ff29b1c467?q=80&w=1800&auto=format&fit=crop',
    title: 'Modern Minimalism in Barcelona',
    desc: 'A penthouse transformed with natural light and warm textures.',
  },
  {
    img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?q=80&w=1800&auto=format&fit=crop',
    title: 'Classic Milanese Apartment',
    desc: 'Luxury meets history in this 19th-century renovation.',
  },
  {
    img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1800&auto=format&fit=crop',
    title: 'Coastal Retreat in Sardinia',
    desc: 'An airy summer home inspired by the Mediterranean.',
  },
];

const Portfolio = () => {
  const [sIndex, setSIndex] = useState(0);
  const [fading, setFading] = useState(false);
  const autoRef = useRef(null);
  const slide = sliderData[sIndex];

  const goTo = useCallback((i) => {
    setFading(true);
    setTimeout(() => {
      setSIndex(i);
      setFading(false);
    }, 350);
  }, []);

  const next = useCallback(() => goTo((sIndex + 1) % sliderData.length), [sIndex, goTo]);
  const prev = useCallback(() => goTo((sIndex - 1 + sliderData.length) % sliderData.length), [sIndex, goTo]);

  useEffect(() => {
    autoRef.current = setInterval(next, 5000);
    return () => clearInterval(autoRef.current);
  }, [next]);

  const resetAuto = () => {
    clearInterval(autoRef.current);
    autoRef.current = setInterval(next, 5000);
  };

  return (
    <div className="slider-section-wrapper" id="portfolio">
      <section className="slider-hero">
        <img
          className="slider-bg-img"
          src={slide.img}
          alt="Project slide"
          style={{ opacity: fading ? 0 : 1 }}
        />
        <div className="slider-overlay" />
        <div className="slider-arrow left" onClick={() => { prev(); resetAuto(); }}>&#8249;</div>
        <div className="slider-arrow right" onClick={() => { next(); resetAuto(); }}>&#8250;</div>
        <div className="slider-content-box">
          <h1 id="sliderHeading" style={{ opacity: fading ? 0 : 1, transition: 'opacity 0.35s' }}>{slide.title}</h1>
          <p id="sliderParagraph" style={{ opacity: fading ? 0 : 1, transition: 'opacity 0.35s' }}>{slide.desc}</p>
          <a href="#contact" className="consult-btn" onClick={e => {
            e.preventDefault();
            const el = document.getElementById('contact');
            if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
          }}>Start Your Project &#8599;</a>
        </div>
        <div className="slider-dots">
          {sliderData.map((_, i) => (
            <div
              key={i}
              className={`slider-dot${i === sIndex ? ' active' : ''}`}
              onClick={() => { goTo(i); resetAuto(); }}
            />
          ))}
        </div>
      </section>
      <section className="marquee-section">
        <div className="marquee-track">
          <h2>DESIGNED FOR LIVING</h2>
          <h2>DESIGNED FOR LIVING</h2>
          <h2>DESIGNED FOR LIVING</h2>
        </div>
      </section>
    </div>
  );
};

// ---------- PROCESS COMPONENT ----------
const Process = () => {
  const itemsRef = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateX(0) translateY(0) scale(1)';
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    itemsRef.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="harmony-section" id="process">
      <div className="decor-line dl-left" />
      <div className="decor-line dl-right" />
      <div className="harmony-wrapper">
        <div className="perks-list">
          {['CONSULTATION', 'CONCEPT DESIGN', '3D VISUALIZATION', 'EXECUTION & STYLING'].map((title, i) => (
            <div
              key={i}
              className="perks-item"
              ref={el => itemsRef.current[i] = el}
              style={{ opacity: 0, transform: 'translateX(-20px)', transition: `opacity 0.5s ${i * 0.1}s, transform 0.5s ${i * 0.1}s` }}
            >
              <span className="perks-number">0{i + 1}</span>
              <h3 className="perks-title">{title}</h3>
            </div>
          ))}
        </div>
        <div className="perks-center">
          <div className="perks-tag">OUR PROCESS</div>
          <h1 className="perks-heading">HOW WE <br /> WORK</h1>
          <div className="perks-subtitle"><span className="highlight-icon">&#10023;</span> from first sketch <br /> to final reveal</div>
          <div
            className="nature-image"
            ref={el => itemsRef.current[4] = el}
            style={{ opacity: 0, transform: 'scale(0.9)', transition: 'opacity 0.7s, transform 0.7s' }}
          >
            <img src="https://images.unsplash.com/photo-1604014237800-1c9102c219da?q=80&w=1200&auto=format&fit=crop" alt="Design process" />
          </div>
        </div>
        <div className="perks-details">
          {[
            'We listen to your needs, lifestyle, and aspirations to build a tailored design brief.',
            'Mood boards, layout options, and material palettes bring the vision to life.',
            'Photorealistic renderings let you experience the space before construction begins.',
            'We manage contractors, furniture procurement, and final styling for a flawless finish.',
          ].map((text, i) => (
            <div
              key={i}
              className="detail-card"
              ref={el => itemsRef.current[5 + i] = el}
              style={{ opacity: 0, transform: 'translateX(20px)', transition: `opacity 0.5s ${i * 0.1}s, transform 0.5s ${i * 0.1}s` }}
            >
              <p className="detail-text">{text}</p>
              <button className="detail-arrow">&#8599;</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ---------- TEAM COMPONENT ----------
const teamData = [
  { role: 'Lead Designer', name: 'Elena Rossi', img: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=900' },
  { role: 'Creative Director', name: 'Marco Bianchi', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=900' },
  { role: 'Project Manager', name: 'Sofia Verdi', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=900' },
  { role: 'Stylist & Curator', name: 'Luca Neri', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=900' },
];

const Team = () => (
  <section className="collab-section">
    <div className="collab-wrapper">
      <div className="collab-header-flex">
        <div className="collab-main-heading">Meet <br /> Our Team</div>
        <div className="collab-social-links">Instagram <br /> Pinterest <br /> LinkedIn <br /> Houzz</div>
      </div>
      <div className="collab-list-holder">
        {teamData.map((member, i) => (
          <div className="collab-hover-item" key={i}>
            <div className="collab-content-flex">
              <div className="collab-role-text">{member.role}</div>
              <div className="collab-name-title">{member.name}</div>
            </div>
            <img className="collab-floating-image" src={member.img} alt={member.name} />
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ---------- FOOTER COMPONENT ----------
const Footer = () => (
  <footer className="main-footer" id="contact">
    <div className="footer-grid">
      <div className="footer-brand-col">
        <div className="footer-logo">STUDIO<span className="gold-accent">&#10023;</span><br />LUMINA</div>
        <p className="footer-brand-desc">Boutique interior design studio crafting bespoke residential and commercial spaces worldwide.</p>
        <div className="footer-social-row">
          <a href="#" className="footer-social-icon">&#9998;</a>
          <a href="#" className="footer-social-icon">&#9998;</a>
          <a href="#" className="footer-social-icon">&#9998;</a>
        </div>
      </div>
      <div className="footer-col">
        <h4>Services</h4>
        <ul>
          <li><a href="#">Residential Design</a></li>
          <li><a href="#">Commercial Spaces</a></li>
          <li><a href="#">Furniture Curation</a></li>
          <li><a href="#">Renovation</a></li>
        </ul>
      </div>
      <div className="footer-col">
        <h4>Studio</h4>
        <ul>
          <li><a href="#">About</a></li>
          <li><a href="#">Portfolio</a></li>
          <li><a href="#">Process</a></li>
          <li><a href="#">Careers</a></li>
        </ul>
      </div>
      <div className="footer-newsletter-col">
        <h4 style={{ color: '#fff', fontSize: '11px', letterSpacing: '2px' }}>Newsletter</h4>
        <p>Sign up for design insights and project reveals.</p>
        <div className="footer-newsletter-form">
          <input type="email" placeholder="Your email" />
          <button>Subscribe</button>
        </div>
        <div style={{ marginTop: '20px' }}>
          <span>&#9993; ciao@studiolumina.com</span><br />
          <span>&#9742; +39 02 123 4567</span>
        </div>
      </div>
    </div>
    <div className="footer-bottom-bar">
      <span>&copy; 2026 Studio Lumina &middot; Design That Inspires</span>
      <div className="footer-bottom-links">
        <a href="#">Privacy</a>
        <a href="#">Terms</a>
        <a href="#" style={{ color: 'var(--gold-glow)' }}>Made with passion</a>
      </div>
    </div>
  </footer>
);

// ---------- MAIN APP ----------
const App = () => (
  <div className="app-root">
    <Navbar />
    <Hero />
    <Services />
    <About />
    <Portfolio />
    <Process />
    <Team />
    <Footer />
  </div>
);

export default App;
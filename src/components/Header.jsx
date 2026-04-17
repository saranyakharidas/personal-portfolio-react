import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path ? 'active' : '';

  return (
    <header id="header" className="fixed-top">
      <div className="container-fluid d-flex justify-content-between align-items-center">
        <h1 className="logo me-auto me-lg-0">
          <Link to="/">SARANYA</Link>
        </h1>

        <nav id="navbar" className={`navbar ${isMenuOpen ? 'navbar-mobile' : ''}`}>
          <ul>
            <li><Link to="/" className={isActive('/')}>Home</Link></li>
            <li><Link to="/about" className={isActive('/about')}>About</Link></li>
            <li><Link to="/resume" className={isActive('/resume')}>Resume</Link></li>
            <li><Link to="/services" className={isActive('/services')}>Services</Link></li>
            <li><Link to="/portfolio" className={isActive('/portfolio')}>Portfolio</Link></li>
            <li><Link to="/contact" className={isActive('/contact')}>Contact</Link></li>
          </ul>
          <i 
            className="bi bi-list mobile-nav-toggle"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          ></i>
        </nav>

        <div className="header-social-links">
          <a href="https://www.twitter.com" className="twitter"><i className="bi bi-twitter"></i></a>
          <a href="https://m.facebook.com/profile.php?id=100091553820733" className="facebook"><i className="bi bi-facebook"></i></a>
          <a href="https://instagram.com/saranyakh4?igshid=ZDdkNTZiNTM=" className="instagram"><i className="bi bi-instagram"></i></a>
          <a href="https://www.linkedin.com" className="linkedin"><i className="bi bi-linkedin"></i></a>
        </div>
      </div>
    </header>
  );
}

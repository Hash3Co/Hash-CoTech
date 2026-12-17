import React, { useEffect, useState } from "react";
import { Mail, Phone, MapPin, Instagram, Facebook, ArrowUp } from "lucide-react";
import { NavLink } from "react-router-dom";

const logo = new URL("../../assets/Images/logo2.png", import.meta.url).href;

export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLogoError = () => {
    console.error("Logo failed to load");
    setLogoError(true);
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      setShowScrollTop(scrollTop > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
      <footer className="footer">
        {/* Decorative Wave */}
        <div className="footer-wave" aria-hidden="true">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path
                d="M0,0 C150,100 350,0 600,50 C850,100 1050,0 1200,50 L1200,120 L0,120 Z"
                fill="url(#gradient)"
            />
            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#667eea" stopOpacity="1" />
                <stop offset="100%" stopColor="#764ba2" stopOpacity="1" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="footer-main">
          <div className="container">
            <div className="footer-content">
              {/* Brand Section */}
              <div className="footer-brand">
                <div className="logo-container">
                  {!logoError ? (
                      <img
                          src={logo}
                          alt="Hash & Co Technologies Logo"
                          className="logo-image"
                          onError={handleLogoError}
                      />
                  ) : (
                      <span className="brand-name">Hash &amp; Co Technologies</span>
                  )}
                </div>
                <p className="brand-description">
                  Crafting digital experiences that elevate your brand and engage your audience.
                  Let's build something extraordinary together.
                </p>
                <div className="brand-badge">
                  <span>🚀 Trusted by businesses worldwide</span>
                </div>
              </div>

              {/* Quick Links */}
              <div className="footer-section">
                <h4>Quick Links</h4>
                <ul className="footer-links">
                  <li><NavLink to="/">Home</NavLink></li>
                  <li><NavLink to="/about">About</NavLink></li>
                  <li><NavLink to="/portfolio">Portfolio</NavLink></li>
                  <li><NavLink to="/service">Services</NavLink></li>
                  <li><NavLink to="/contact">Contact</NavLink></li>
                </ul>
              </div>

              {/* Services */}
              <div className="footer-section">
                <h4>Services</h4>
                <ul className="footer-links">
                  <li>
                    <NavLink
                        to="/portfolio"
                        className={({ isActive }) =>
                            isActive ? "footer-link active" : "footer-link"
                        }
                    >
                      Web Designs
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                        to="/service"
                        className={({ isActive }) =>
                            isActive ? "footer-link active" : "footer-link"
                        }
                    >
                      Development
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                        to="/service"
                        className={({ isActive }) =>
                            isActive ? "footer-link active" : "footer-link"
                        }
                    >
                      Branding
                    </NavLink>
                  </li>

                  <li>
                    <NavLink
                        to="/contact"
                        className={({ isActive }) =>
                            isActive ? "footer-link active" : "footer-link"
                        }
                    >
                      Consulting
                    </NavLink>
                  </li>
                </ul>
              </div>

              {/* Contact Info */}
              <div className="footer-section footer-contact">
                <h4>Get in Touch</h4>
                <div className="contact-info">
                  <div className="contact-item">
                    <Mail size={18} aria-hidden="true" />
                    <a href="mailto:hash3co@gmail.com">hash3co@gmail.com</a>
                  </div>
                  <div className="contact-item">
                    <Phone size={18} aria-hidden="true" />
                    <a href="tel:+26659507232">(266) 5950 7232</a>
                  </div>
                  <div className="contact-item">
                    <MapPin size={18} aria-hidden="true" />
                    <span>Maseru, Lesotho</span>
                  </div>
                </div>

                <div className="social-section">
                  <p className="social-title">Follow Us</p>
                  <div className="social-links">
                    <a
                        href="https://www.instagram.com/hash3co"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Hash & Co Technologies on Instagram"
                        className="social-link"
                    >
                      <Instagram size={20} aria-hidden="true" />
                    </a>
                    <a
                        href="https://www.facebook.com/Hash%20%26%20Co"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Find Hash & Co on Facebook"
                        className="social-link"
                    >
                      <Facebook size={20} aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <div className="container">
            <div className="footer-copyright">
              <p>&copy; {new Date().getFullYear()} Hash &amp; Co Technologies. All rights reserved.</p>
              <div className="footer-legal">
                <NavLink
                    to="/privacy-policy"
                    className="footer-legal-link"
                >
                  Privacy Policy
                </NavLink>

                <span className="footer-divider" aria-hidden="true">•</span>

                <NavLink
                    to="/terms-of-service"
                    className="footer-legal-link"
                >
                  Terms of Service
                </NavLink>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <button
            type="button"
            className={`scroll-top ${showScrollTop ? "show" : ""}`}
            onClick={scrollToTop}
            aria-label="Scroll to top"
        >
          <ArrowUp size={20} aria-hidden="true" />
        </button>
      </footer>
  );
}
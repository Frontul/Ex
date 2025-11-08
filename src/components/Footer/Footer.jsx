import React, { useEffect, useRef } from "react";
import "./Footer.scss";
import foxLogo from "../../assets/services/fox1.png";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Footer = () => {
  const footerRef = useRef(null);
  let vantaEffect = useRef(null);

  useEffect(() => {
    const loadVanta = async () => {
      if (!window.THREE) {
        await new Promise((resolve) => {
          const script = document.createElement("script");
          script.src =
            "https://cdnjs.cloudflare.com/ajax/libs/three.js/r121/three.min.js";
          script.onload = resolve;
          document.body.appendChild(script);
        });
      }

      await new Promise((resolve) => {
        const script = document.createElement("script");
        script.src =
          "https://cdn.jsdelivr.net/npm/vanta/dist/vanta.waves.min.js";
        script.onload = resolve;
        document.body.appendChild(script);
      });

      if (window.VANTA && footerRef.current) {
        vantaEffect.current = window.VANTA.WAVES({
          el: footerRef.current,
          mouseControls: false,
          touchControls: false,
          gyroControls: false,
          minHeight: 200.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          color: 0x0a0228,
          shininess: 60,
          waveHeight: 12,
          waveSpeed: 0.35,
          zoom: 0.85,
          backgroundColor: 0x00070b,
        });
      }
    };

    loadVanta();
    return () => {
      if (vantaEffect.current) vantaEffect.current.destroy();
    };
  }, []);

  const handleMouseEnter = () => {
    if (vantaEffect.current) {
      vantaEffect.current.setOptions({
        waveSpeed: 0.7,
        color: 0x7133dd,
      });
    }
  };

  const handleMouseLeave = () => {
    if (vantaEffect.current) {
      vantaEffect.current.setOptions({
        waveSpeed: 0.35,
        color: 0x0a0228,
      });
    }
  };

  return (
    <footer
      className="footer"
      ref={footerRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="footer__overlay">
        <div className="footer__container">
          {/* 🦊 Лого + назва у два рядки */}
          <div className="footer__left">
            <img src={foxLogo} alt="SwiftFox Logo" className="footer__logo" />
            <div className="footer__brand">
              <span className="brand-line">SwiftFox</span>
              <span className="brand-line accent">Logistics</span>
            </div>
          </div>

          {/* 📍 Контакти */}
          <div className="footer__contact-block">
            <div className="footer__contact-inner">
              <div className="contact-item">
                <FaMapMarkerAlt className="icon" />
                <div>
                  <h4>Адреса</h4>
                  <p>Київ, провулок Лобачевського, 7</p>
                </div>
              </div>

              <div className="contact-item">
                <FaPhoneAlt className="icon" />
                <div>
                  <h4>Телефон</h4>
                  <p>
                    <a href="tel:+380685552743">+380 68 555 27 43</a>
                  </p>
                </div>
              </div>

              <div className="contact-item">
                <FaEnvelope className="icon" />
                <div>
                  <h4>Email</h4>
                  <p>
                    <a href="mailto:info@swiftfox-logistic.com">
                      info@swiftfox-logistic.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 🔗 Навігація */}
          <nav className="footer__nav">
            <a href="/services" className="footer__link">
              Послуги
            </a>
            <a href="#newsSection" className="footer__link">
              Новини
            </a>
            <a href="#findus" className="footer__link">
              Контакти
            </a>
          </nav>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="footer__bottom-container">
          <span>
            © {new Date().getFullYear()} SwiftFox Logistics. All rights reserved.
          </span>
          <div className="footer__socials">
            <a href="#"><i className="fab fa-facebook-f"></i></a>
            <a href="#"><i className="fab fa-instagram"></i></a>
            <a href="#"><i className="fab fa-linkedin-in"></i></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

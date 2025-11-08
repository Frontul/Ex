import React, { useEffect, useRef, useState } from "react";
import { useLocation, Link, useNavigate } from "react-router-dom";
import "./Header.scss";
import foxLogo from "../../assets/services/fox1.png";

const Header = () => {
  const headerRef = useRef(null);
  const textRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isServicesPage = location.pathname === "/services";

  // 🌊 VANTA WAVES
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

      if (window.VANTA && headerRef.current) {
        window.VANTA.WAVES({
          el: headerRef.current,
          mouseControls: true,
          touchControls: true,
          gyroControls: false,
          minHeight: 400.0,
          minWidth: 200.0,
          scale: 1.0,
          scaleMobile: 1.0,
          backgroundAlpha: 0.0,
          color: 0x0a0228,
          shininess: 120.0,
          waveHeight: 30.0,
          waveSpeed: 1.0,
          zoom: 0.9,
        });
      }
    };

    loadVanta();

    return () => {
      if (window.VANTA && window.VANTA.current) {
        window.VANTA.current.destroy();
      }
    };
  }, []);

  // 🪶 Рух тексту за мишкою (тільки на головній)
  useEffect(() => {
    if (isServicesPage) return;

    const handleMouseMove = (e) => {
      if (!textRef.current) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 10;
      const y = (e.clientY / innerHeight - 0.5) * -10;
      textRef.current.style.transform = `translate(-50%, -50%) rotateX(${y}deg) rotateY(${x}deg)`;
      textRef.current.style.textShadow = `${x * 1.5}px ${y * 1.5}px 25px rgba(231,240,136,0.5)`;
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isServicesPage]);

  // 📍 Перехід до секції FindUsSection (контакти)
  const handleContactsClick = (e) => {
    e.preventDefault();
    if (isServicesPage) {
      const section = document.querySelector("#findus");
      if (section) section.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/services#findus");
    }
    setMenuOpen(false);
  };

  // 📦 Перехід до секції контактів при натисканні кнопки на головній
  const handleOrderClick = () => {
    const contactSection = document.querySelector("#contactSection");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`header ${isServicesPage ? "services-header" : ""}`}
      ref={headerRef}
    >
      <div className="header__container">
        {/* 🦊 Лого + назва */}
        <div className="header__brandbox">
          <img src={foxLogo} alt="Fox Logo" className="header__logo" />
          <div className="header__brand">
            <span className="brand-line">SwiftFox</span>
            <span className="brand-line brand-line--accent">Logistic</span>
          </div>
        </div>

        {/* 🔗 Навігація */}
        <nav className={`header__nav ${menuOpen ? "open" : ""}`}>
          <ul className="header__list">
            <li>
              <Link
                to="/"
                className={`header__link ${
                  location.pathname === "/" ? "active" : ""
                }`}
                onClick={() => setMenuOpen(false)}
              >
                Головна
              </Link>
            </li>
            <li>
              <Link
                to="/services"
                className={`header__link ${
                  location.pathname === "/services" ? "active" : ""
                }`}
                onClick={() => setMenuOpen(false)}
              >
                Послуги
              </Link>
            </li>
            <li>
              <a
                href="#newsSection"
                className="header__link"
                onClick={() => setMenuOpen(false)}
              >
                Новини
              </a>
            </li>
            <li>
              <a
                href="/services#findus"
                className="header__link"
                onClick={handleContactsClick}
              >
                Контакти
              </a>
            </li>
          </ul>
        </nav>

        {/* 📦 Кнопка (тільки на головній) */}
        {!isServicesPage && (
          <button className="header__btn" onClick={handleOrderClick}>
            📦 Залишити заявку
          </button>
        )}

        {/* 🍔 Бургер */}
        <button
          aria-label="Відкрити меню"
          className={`burger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      {/* 🌌 Центральний текст — лише на головній */}
      {!isServicesPage && (
        <>
          <div className="header__inner" ref={textRef}>
            <div className="header__title-box">
              <h1 className="header__title">SwiftFox Logistic</h1>
              <p className="header__subtitle">Швидкі та розумні доставки</p>
              <p className="header__motto">
                Ми з радістю виконаємо всі ваші побажання!
              </p>
            </div>
          </div>
          <div className="header__glow-bottom" />
        </>
      )}
    </header>
  );
};

export default Header;

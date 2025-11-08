import React, { useEffect, useRef, useState } from "react";
import "./FindUsSection.scss";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import foxLogo from "../../assets/services/fox1.png";

const FindUsSection = () => {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [highlight, setHighlight] = useState(false);

  // 🌟 Анімація появи при скролі
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) setVisible(true);
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => sectionRef.current && observer.unobserve(sectionRef.current);
  }, []);

  // 💫 Підсвічування, якщо перехід із хешем #findus
  useEffect(() => {
    if (window.location.hash === "#findus") {
      const section = document.querySelector("#findus");
      if (section) {
        setTimeout(() => {
          section.scrollIntoView({ behavior: "smooth" });
          setHighlight(true);
          setTimeout(() => setHighlight(false), 2500); // гасне через 2.5с
        }, 400);
      }
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="findus"
      className={`findus-section ${visible ? "visible" : ""} ${highlight ? "highlight" : ""}`}
    >
      <div className="findus-container">
        {/* === Мапа === */}
        <div className="findus-map">
          <div className="map-wrapper">
            <iframe
              title="SwiftFox Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2539.818119482223!2d30.454587776789644!3d50.464884771592024!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4cecf2dc1f59f%3A0xa5f1d004084dbcb9!2z0L_RgNC-0YHQv9C10LrRgiDQvtC_0LXRgNC80LjQvdC40YbQsCwgNywg0JrQuNGX0LLRgdC60LDRjyDQvtCx0LvQsNGB0YLRjCwg0KHRg9C80YssIDA0MDAx!5e0!3m2!1suk!2sua!4v1730883068880!5m2!1suk!2sua"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>

            {/* 🦊 Лого у центрі карти */}
            <div className="fox-marker">
              <img src={foxLogo} alt="SwiftFox marker" />
            </div>
          </div>
        </div>

        {/* === Контактна інформація === */}
        <div className="findus-info">
          <h2>
            Наші <span>контакти</span>
          </h2>

          <div className="info-box">
            <div className="info-glow"></div>
            <div className="info-inner-glow"></div>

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
                <p>+380 68 555 27 43</p>
              </div>
            </div>

            <div className="contact-item">
              <FaEnvelope className="icon" />
              <div>
                <h4>Email</h4>
                <p>info@swiftfox-logistic.com</p>
              </div>
            </div>

            <div className="decor-line"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FindUsSection;

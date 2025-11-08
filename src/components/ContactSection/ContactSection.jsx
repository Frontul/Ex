import React, { useState, useEffect, useRef } from "react";
import "./ContactSection.scss";
import mapImg from "../../assets/services/map-img.png";

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const sectionRef = useRef(null);
  const mapRef = useRef(null);

  // 🌟 Анімація появи секції
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("visible");
        });
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  // 🗺️ Ефект руху карти
  useEffect(() => {
    let angle = 0;
    let rafId;

    const animate = () => {
      angle += 0.004;
      const x = Math.sin(angle) * 25;
      const y = Math.cos(angle * 0.6) * 10;
      if (mapRef.current) {
        mapRef.current.style.transform = `translate(${x}px, ${y}px)`;
      }
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  // 📞 Відправка форми
  const handleSubmit = (e) => {
    e.preventDefault();
    const phonePattern = /^[0-9+\-\s]{9,15}$/;
    if (!phonePattern.test(phone)) {
      setError("Будь ласка, введіть правильний номер телефону");
      return;
    }
    setError("");
    setSubmitted(true);
    e.target.reset();
    setPhone("");
  };

  return (
    <section className="contact-section" ref={sectionRef} id="contact">
      <div className="container contact-section__container">
        {/* 🗺️ Карта */}
        <div className="contact-section__map">
          <div className="map-wrapper" ref={mapRef}>
            <img src={mapImg} alt="Europe logistics map" className="map-image" />
            <div className="heart">
              <span className="heart-tooltip">
                Україна — серце нашої логістики 💛💙
              </span>
            </div>
          </div>
        </div>

        {/* 📋 Форма */}
        <div className="contact-section__form">
          <h6 className="contact-section__title">
            Розкажіть про ваш вантаж, а ми запропонуємо найкраще рішення.
          </h6>
          <p className="contact-section__subtitle">
            Залиште заявку, і ми розпочнемо просто зараз!
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form__row">
              <input type="text" placeholder="Ваше ім'я *" required />
              <input
                type="tel"
                placeholder="Телефон *"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
            </div>

            {error && <p className="form-error">{error}</p>}

            <div className="form__row">
              <input type="text" placeholder="Місто відправлення" />
              <input type="text" placeholder="Місто доставки" />
            </div>

            <textarea placeholder="Ваші побажання" rows="3"></textarea>

            <div className="form__radio">
              <p>Зв’язок:</p>
              <label>
                <input type="radio" name="contact" defaultChecked /> Телефон
              </label>
              <label>
                <input type="radio" name="contact" /> Месенджер
              </label>
            </div>

            <button type="submit" className="form__submit">
              📦 Надіслати заявку
            </button>
          </form>
        </div>
      </div>

      {/* ✅ Модальне вікно — "Дякуємо!" */}
      {submitted && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-icon">💫</div>
            <h3>
              <span style={{ color: "#0057b7" }}>Дякуємо!</span>{" "}
              <span style={{ color: "#ffd700" }}>💛</span>
            </h3>
            <p>Ми зв’яжемося з вами найближчим часом 💌</p>
            <button onClick={() => setSubmitted(false)}>Закрити</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default ContactSection;

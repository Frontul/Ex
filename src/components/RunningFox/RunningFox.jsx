import React, { useEffect, useState, useMemo, useRef } from "react";
import "./RunningFox.scss";
import foxImg from "../../assets/services/fox1.png";
import whooshSound from "../../assets/sounds/whoosh.mp3";

const RunningFox = () => {
  const stats = useMemo(
    () => [
      { number: 98, suffix: "%", label: "Грузів доставлено без затримок" },
      { number: 58901, suffix: "", label: "Оброблених замовлень у 2024 році" },
      { number: 600, suffix: "+", label: "Клієнтів у 8 країнах світу" },
      { number: 20, suffix: "+", label: "Років досвіду у логістиці" },
    ],
    []
  );

  const [visible, setVisible] = useState(false);
  const [counts, setCounts] = useState(stats.map(() => 0));
  const sectionRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisible(true);
          if (audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.play().catch(() => {});
          }
        }
      },
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const duration = 1800;
    const start = performance.now();
    const animate = (time) => {
      const progress = Math.min((time - start) / duration, 1);
      setCounts(stats.map((item) => Math.floor(item.number * progress)));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [visible, stats]);

  return (
    <section className="running-fox-section" ref={sectionRef}>
      <audio ref={audioRef} src={whooshSound} preload="auto" />

      <div className="fox-particles">
        <span></span><span></span><span></span><span></span><span></span>
      </div>

      <div className="container running-fox__container">
        <div className="running-fox__track">
          <div className="fox-shadow"></div>
          <img src={foxImg} alt="Running Fox" className="running-fox__img" />
          <div className="running-fox__line"></div>
          <div className="fox-glow-line"></div>
        </div>

        <h2 className="running-fox__title">SwiftFox Logistic</h2>
        <p className="running-fox__text">
          Швидкість, гнучкість і точність у кожній доставці.
        </p>

        <div className="stats-grid">
          {stats.map((item, index) => (
            <div
              key={index}
              className={`stat-item ${visible ? "show" : ""}`}
              style={{ transitionDelay: `${index * 0.2}s` }}
            >
              <h2>
                {counts[index]}
                {counts[index] >= item.number ? item.suffix : ""}
              </h2>
              <p>{item.label}</p>
            </div>
          ))}
        </div>

        <div className={`running-fox__message ${visible ? "show" : ""}`}>
          <p>Ми працюємо для вашого успіху ✨</p>
        </div>
      </div>
      <div className="running-fox__glow"></div>
    </section>
  );
};

export default RunningFox;

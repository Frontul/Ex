import React, { useEffect, useRef, useState } from "react";
import foxVideo from "../../assets/animations/fox.mp4";
import foxLogo from "../../assets/services/fox1.png";
import "./FoxSection.scss";

const FoxSection = () => {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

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

  return (
    <section
      className={`fox-section ${visible ? "visible" : ""}`}
      ref={sectionRef}
    >
      {/* 🌌 Світлові частинки */}
      <div className="fox-particles">
        <span></span><span></span><span></span><span></span><span></span>
      </div>

      <div className="container fox-section__inner">
        {/* 🎥 Відео */}
        <div className="fox-section__video">
          <div className="fox-glow-video"></div>
          <video
            src={foxVideo}
            autoPlay
            loop
            muted
            playsInline
            className="fox-video"
          />
        </div>

        {/* 📜 Текстова частина */}
        <div className="fox-section__text">
          <div className="fox-text-glow"></div>
          <h2 className="header-glitch">
            Ми на вашому боці в усьому логістичному шляху
          </h2>
          <p>
            Від митного оформлення до доставки “під двері” —  
            ми беремо відповідальність за кожен етап перевезення.  
            Ваш бізнес зосереджується на головному,  
            поки наш лис дбає про решту.
          </p>
        </div>
      </div>

      {/* 🌠 Загальне сяйво секції */}
      <div className="fox-glow"></div>
    </section>
  );
};

export default FoxSection;

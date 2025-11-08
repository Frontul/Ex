import React, { useEffect, useState, useRef } from "react";
import "./DeliveryBox.scss";
import boxImg from "../../assets/services/box.png";
import boxSound from "../../assets/sounds/box-ding.mp3";
import rewardSound from "../../assets/sounds/festive-fanfare.mp3";
import bgMusic from "../../assets/sounds/happy-tune.mp3";
import boxVideo from "../../assets/animations/fox2.mp4";

const DeliveryBox = () => {
  const [showBox, setShowBox] = useState(false);
  const [showVideo, setShowVideo] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [closed, setClosed] = useState(false);
  const musicRef = useRef(null);

  // === 🧭 Поява коробки зі звуком ===
  useEffect(() => {
    if (closed) return;

    const audio = new Audio(boxSound);
    audio.volume = 0.8;

    // ✅ Розблокування аудіо після першої взаємодії
    const unlockAudio = () => {
      audio.play().catch(() => {});
      audio.pause();
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("mousemove", unlockAudio);
    };
    window.addEventListener("click", unlockAudio);
    window.addEventListener("mousemove", unlockAudio);

    // 🕐 Показ коробки 
    const timer = setTimeout(() => {
      setShowBox(true);
      // 🎵 Дзвіночок
      audio.currentTime = 0;
      audio.play().catch(() => {});
      // ✨ Ефект сяйва при появі
      createSparkle();
    }, 240000);

    return () => {
      clearTimeout(timer);
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("mousemove", unlockAudio);
    };
  }, [closed]);

  const handleOpenVideo = () => {
    setShowVideo(true);
    setShowMessage(false);

    // 🎶 Фонова музика
    const music = new Audio(bgMusic);
    music.volume = 0.5;
    music.loop = true;
    music.play().catch(() => {});
    musicRef.current = music;
  };

  const handleCloseVideo = () => {
    setShowVideo(false);
    setShowMessage(false);
    setShowBox(false);
    setClosed(true);
    if (musicRef.current) {
      musicRef.current.pause();
      musicRef.current = null;
    }
    createConfetti();
  };

  const handleVideoEnd = () => {
    if (musicRef.current) {
      musicRef.current.volume = 0.2;
      setTimeout(() => {
        musicRef.current.pause();
        musicRef.current = null;
      }, 1500);
    }
    const reward = new Audio(rewardSound);
    reward.volume = 0.8;
    reward.play().catch(() => {});
    setTimeout(() => setShowMessage(true), 800);
  };

  // 🎆 Конфеті при закритті
  const createConfetti = () => {
    for (let i = 0; i < 80; i++) {
      const confetti = document.createElement("div");
      confetti.className = "confetti";
      confetti.style.left = Math.random() * 100 + "vw";
      confetti.style.animationDelay = Math.random() * 2 + "s";
      confetti.style.background =
        Math.random() > 0.5 ? "#ffd700" : "#0057b7"; 
      document.body.appendChild(confetti);
      setTimeout(() => confetti.remove(), 4000);
    }
  };

  // ✨ Маленькі іскри при появі коробки
  const createSparkle = () => {
    for (let i = 0; i < 20; i++) {
      const spark = document.createElement("div");
      spark.className = "spark";
      spark.style.left = Math.random() * 100 + "%";
      spark.style.top = Math.random() * 100 + "%";
      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 2000);
    }
  };

  if (closed) return null;

  return (
    <>
      {showBox && !showVideo && (
        <div className="delivery-box" onClick={handleOpenVideo}>
          <div className="delivery-box__glow"></div>
          <img src={boxImg} alt="Gift Box" className="delivery-box__img" />
          <p className="delivery-box__text">🎁 Посилка для найкращого вчителя!</p>
        </div>
      )}

      {showVideo && (
        <div className="delivery-video-overlay">
          <div className="delivery-video">
            <video autoPlay controls onEnded={handleVideoEnd}>
              <source src={boxVideo} type="video/mp4" />
            </video>

            {showMessage && (
              <div className="thankyou-message fade-in">
                <h2>💛 Дякуємо найкращому вчителю 💜</h2>
                <p>
                  за терпіння, доброту та неймовірні уроки! <br />
                  Ви назавжди залишаєтесь у наших серцях 💫
                </p>
              </div>
            )}

            <button className="delivery-close" onClick={handleCloseVideo}>
              🦊 Закрити свято
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default DeliveryBox;

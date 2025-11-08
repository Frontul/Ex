import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "./MainSection.scss";
import FoxSection from "../FoxSection/FoxSection";
import ContactSection from "../ContactSection/ContactSection";
import Steps from "../Steps/Steps";
import RunningFox from "../RunningFox/RunningFox";
import NewsSection from "../NewsSection/NewsSection";
import CalculatorModal from "../CalculatorModal/CalculatorModal";
import LogisticModal from "../LogisticModal/LogisticModal";

import autoImg from "../../assets/services/auto.jpeg";
import aviaImg from "../../assets/services/avia.jpeg";
import seaImg from "../../assets/services/sea.jpeg";
import trainImg from "../../assets/services/train.jpeg";
import cargoImg from "../../assets/services/cargo.jpeg";
import dangerImg from "../../assets/services/danger.jpeg";
import oversizeImg from "../../assets/services/oversize.jpeg";
import tempImg from "../../assets/services/temperature.jpeg";
import customsImg from "../../assets/services/customs.jpeg";

const services = [
  { id: "auto", name: "Автоперевезення", img: autoImg },
  { id: "avia", name: "Авіаперевезення", img: aviaImg },
  { id: "sea", name: "Морські перевезення", img: seaImg },
  { id: "train", name: "Залізничні перевезення", img: trainImg },
  { id: "cargo", name: "Збірні вантажі", img: cargoImg },
  { id: "danger", name: "Небезпечні вантажі", img: dangerImg },
  { id: "oversize", name: "Негабаритні вантажі", img: oversizeImg },
  { id: "temperature", name: "Температурні перевезення", img: tempImg },
  { id: "customs", name: "Митне оформлення", img: customsImg },
];

const MainSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFading, setIsFading] = useState(false);
  const [isCalcOpen, setIsCalcOpen] = useState(false);
  const [isLogisticOpen, setIsLogisticOpen] = useState(false);
  const [showButtons, setShowButtons] = useState(false);

  const intervalRef = useRef(null);
  const sectionRef = useRef(null);
  const navigate = useNavigate();

  // --- автоперемикання слайдів ---
  const nextSlide = useCallback(() => {
    setIsFading(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev === services.length - 3 ? 0 : prev + 1));
      setIsFading(false);
    }, 300);
  }, []);

  const startAutoScroll = useCallback(() => {
    if (intervalRef.current) return;
    intervalRef.current = setInterval(nextSlide, 4000);
  }, [nextSlide]);

  const stopAutoScroll = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    startAutoScroll();
    return stopAutoScroll;
  }, [startAutoScroll, stopAutoScroll]);

  // --- показати кнопки після появи секції ---
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => setShowButtons(entries[0].isIntersecting),
      { threshold: 0.3 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => sectionRef.current && observer.unobserve(sectionRef.current);
  }, []);

  // --- керування класом body при відкритті модалок ---
  useEffect(() => {
    if (isCalcOpen || isLogisticOpen) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }
  }, [isCalcOpen, isLogisticOpen]);

  return (
    <section className="main-section" ref={sectionRef}>
      <div className="container">
        <div className="services-header fade-in">
          <h2>
            Ми у <span className="brand">SwiftFox Logistic</span> любимо виклики із зірочкою{" "}
            <span className="star">★</span>
          </h2>
          <p className="subtitle">
            Перевезення будь-якої складності — швидко, надійно та з турботою.
          </p>
        </div>

        {/* --- СЛАЙДЕР --- */}
        <div
          className="services__slider"
          onMouseEnter={stopAutoScroll}
          onMouseLeave={startAutoScroll}
        >
          <button
            className="arrow left"
            onClick={() =>
              setCurrentIndex((i) => (i === 0 ? services.length - 3 : i - 1))
            }
          >
            &#10094;
          </button>

          <div
            className={`services__track ${isFading ? "fade" : ""}`}
            style={{ transform: `translateX(-${currentIndex * (100 / 3)}%)` }}
          >
            {services.map((service, index) => (
              <div
                className="services__item"
                key={index}
                onClick={() => navigate(`/services#${service.id}`)}
              >
                <img src={service.img} alt={service.name} />
                <h3>{service.name}</h3>
              </div>
            ))}
          </div>

          <button className="arrow right" onClick={nextSlide}>
            &#10095;
          </button>
        </div>

        {/* --- ІНШІ СЕКЦІЇ --- */}
        <FoxSection />

        {/* ✅ Контактна секція */}
        <div id="contactSection">
          <ContactSection />
        </div>

        <Steps />
        <RunningFox mood="serious" />

        {/* ✅ Новини */}
        <div id="newsSection">
          <NewsSection />
        </div>

        {/* --- ПРИКЛЕЄНІ КНОПКИ (зникають при відкритій модалці) --- */}
        {(!isCalcOpen && !isLogisticOpen) && (
          <div className="sticky-buttons visible">
            <button className="primary" onClick={() => setIsCalcOpen(true)}>
              💰 Розрахунок доставки
            </button>
            <button className="accent" onClick={() => setIsLogisticOpen(true)}>
              👨‍💼 Для логіста
            </button>
          </div>
        )}
      </div> {/* <-- ось цього div не вистачало */}

      {/* --- МОДАЛЬНІ ВІКНА --- */}
      <CalculatorModal isOpen={isCalcOpen} onClose={() => setIsCalcOpen(false)} />
      <LogisticModal isOpen={isLogisticOpen} onClose={() => setIsLogisticOpen(false)} />
    </section>
  );
};

export default MainSection;

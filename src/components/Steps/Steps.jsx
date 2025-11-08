import React, { useEffect } from "react";
import "./Steps.scss";

const steps = [
  { icon: "📄", text: "Надаємо розрахунок вартості" },
  { icon: "🖊️", text: "Підписуємо договір і заявку на перевезення" },
  { icon: "🚛", text: "Подаємо авто на завантаження" },
  { icon: "📢", text: "Інформуємо вас на всіх етапах перевезення" },
  { icon: "📦", text: "Доставляємо вантаж «до дверей»" },
  { icon: "📑", text: "Надсилаємо повний пакет документів" },
  { icon: "👍", text: "Впевнюємось, що ви задоволені співпрацею" },
];

const Steps = () => {
  useEffect(() => {
    const items = document.querySelectorAll(".step");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("show");
          }
        });
      },
      { threshold: 0.2 }
    );
    items.forEach((item) => observer.observe(item));
  }, []);

  return (
    <section className="steps" id="steps">
      <div className="container steps__container">
        <h2 className="steps__title">Що далі?</h2>
        <p className="steps__subtitle">
          Від першого дзвінка до доставки — кожен крок наближає до результату.
        </p>
        <p className="steps__note">Логістика з нами — це просто 💛</p>

        <div className="steps__grid">
          {steps.map((step, index) => (
            <div
              className={`step ${index === steps.length - 1 ? "violet" : ""}`}
              key={index}
              style={{
                height: `${140 + index * 25}px`,
                animationDelay: `${index * 0.15}s`,
              }}
            >
              <div className="shine"></div>
              <div className="step__icon">{step.icon}</div>
              <p className="step__text">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Steps;

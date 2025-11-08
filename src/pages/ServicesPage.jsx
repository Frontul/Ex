import React, { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "./ServicesPage.scss";
import FindUsSection from "../components/FindUsSection/FindUsSection";
import ContactSection from "../components/ContactSection/ContactSection";

import autoImg from "../assets/services/auto.jpeg";
import aviaImg from "../assets/services/avia.jpeg";
import seaImg from "../assets/services/sea.jpeg";
import trainImg from "../assets/services/train.jpeg";
import cargoImg from "../assets/services/cargo.jpeg";
import dangerImg from "../assets/services/danger.jpeg";
import oversizeImg from "../assets/services/oversize.jpeg";
import tempImg from "../assets/services/temperature.jpeg";
import customsImg from "../assets/services/customs.jpeg";

const services = [
  {
    id: "auto",
    name: "Автоперевезення",
    slogan: "Коли важлива швидкість і гнучкість маршруту.",
    img: autoImg,
    desc: `Швидкі та надійні вантажні перевезення по Україні та Європі. 
Ми забезпечуємо доставку «від дверей до дверей» будь-яких типів вантажів — від палетованої продукції до великогабаритних об’єктів. 
Контролюємо маршрут у реальному часі, пропонуємо індивідуальні графіки доставки та оптимальні логістичні рішення від <span class="brand-word">SwiftFox</span>.`,
  },
  {
    id: "avia",
    name: "Авіаперевезення",
    slogan: "Максимальна швидкість, безпека та контроль на кожному етапі.",
    img: aviaImg,
    desc: `Найшвидший спосіб доставити вантаж у будь-яку точку світу. 
Ми співпрацюємо з провідними авіакомпаніями, забезпечуємо повний документальний супровід і відстеження рейсу. 
З <span class="brand-word">SwiftFox</span> ваш вантаж завжди під контролем, навіть на висоті 10 000 метрів.`,
  },
  {
    id: "sea",
    name: "Морські перевезення",
    slogan: "Ефективна доставка між континентами за розумною ціною.",
    img: seaImg,
    desc: `Економічне рішення для великих партій товарів між континентами. 
Ми забезпечуємо перевезення контейнерів FCL і LCL, митне оформлення, страхування та перевалку вантажів у портах. 
<span class="brand-word">SwiftFox</span> гарантує стабільність і найкраще співвідношення ціни та якості.`,
  },
  {
    id: "train",
    name: "Залізничні перевезення",
    slogan: "Надійна доставка великих партій — стабільність у кожному кілометрі.",
    img: trainImg,
    desc: `Залізниця — це баланс швидкості, вартості та безпеки. 
Ми організовуємо перевезення у вагонах, контейнерах і платформах із повним супроводом документів. 
З <span class="brand-word">SwiftFox</span> ви отримаєте стабільну логістику без затримок.`,
  },
  {
    id: "cargo",
    name: "Збірні вантажі",
    slogan: "Вигідно, зручно, без переплат — ваш вантаж у надійних руках.",
    img: cargoImg,
    desc: `Ідеальне рішення для невеликих партій товару без переплат. 
Ми об’єднуємо ваш вантаж з іншими клієнтами, оптимізуючи маршрути й витрати. 
<span class="brand-word">SwiftFox</span> гарантує вчасну доставку і повний контроль з моменту завантаження.`,
  },
  {
    id: "danger",
    name: "Небезпечні вантажі (ADR)",
    slogan: "Безпека понад усе — сертифікований транспорт і досвідчені водії.",
    img: dangerImg,
    desc: `Перевезення хімічних, фармацевтичних та промислових вантажів 2–9 класів. 
Ми маємо ліцензований транспорт, ADR-допуски та спеціально навчений персонал. 
З <span class="brand-word">SwiftFox</span> ваш вантаж у надійних і безпечних руках.`,
  },
  {
    id: "oversize",
    name: "Негабаритні вантажі",
    slogan: "Коли потрібно перевезти те, що інші не беруть.",
    img: oversizeImg,
    desc: `Ми перевозимо великогабаритну техніку, будівельні конструкції та спецобладнання. 
Організовуємо маршрути, супровід, погодження й охорону. 
<span class="brand-word">SwiftFox</span> бере на себе всю логістику — від старту до розвантаження.`,
  },
  {
    id: "temperature",
    name: "Температурні перевезення",
    slogan: "Контроль температури — збереження якості вашого товару.",
    img: tempImg,
    desc: `Перевезення харчових продуктів, медикаментів і хімічної продукції у режимі від –20°C до +20°C. 
Наш транспорт обладнаний холодильними системами з онлайн-моніторингом. 
З <span class="brand-word">SwiftFox</span> ваш вантаж зберігає свою якість у будь-яку пору року.`,
  },
  {
    id: "customs",
    name: "Митне оформлення",
    slogan: "Ваш вантаж без затримок — повний супровід на кожному етапі.",
    img: customsImg,
    desc: `Ми надаємо повний комплекс митних послуг — від консультацій і заповнення декларацій до сплати мит і зборів. 
<span class="brand-word">SwiftFox</span> допоможе пройти кордон швидко, законно і без зайвих витрат.`,
  },
];

const ServicesPage = () => {
  const location = useLocation();
  const [showForm, setShowForm] = useState(false);
  const [selectedService, setSelectedService] = useState("");
  const [thankYou, setThankYou] = useState(false);

  useEffect(() => {
    if (location.hash) {
      const element = document.querySelector(location.hash);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 300);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [location]);

  const handleOrderClick = (serviceName) => {
    setSelectedService(serviceName);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowForm(false);
    setThankYou(true);
    setTimeout(() => setThankYou(false), 3000);
  };

  return (
    <>
      <section className="services-page">
        <div className="container">
          <h1 className="services-page__title">
            Наші <span>Послуги</span>
          </h1>
          <p className="services-page__subtitle">
            <span className="brand-word">SwiftFox Logistic</span> — команда, що знаходить рішення для будь-яких перевезень.
          </p>

          <div className="services-list">
            {services.map((service, index) => (
              <div
                key={service.id}
                id={service.id}
                className={`service-item ${index % 2 === 1 ? "reverse" : ""}`}
              >
                <div className="service-image">
                  <img src={service.img} alt={service.name} />
                </div>
                <div className="service-content">
                  <h2>{service.name}</h2>
                  <p className="service-slogan">{service.slogan}</p>
                  <p dangerouslySetInnerHTML={{ __html: service.desc }}></p>
                  <button
                    className="btn-order yellow"
                    onClick={() => handleOrderClick(service.name)}
                  >
                    Замовити
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {showForm && (
        <div className="modal">
          <div className="modal-content">
            <h3>Замовлення послуги</h3>
            <p className="modal-service-name">{selectedService}</p>
            <form onSubmit={handleSubmit}>
              <input type="text" placeholder="Ваше ім’я" required />
              <input type="tel" placeholder="Номер телефону" required />
              <textarea placeholder="Деталі замовлення"></textarea>
              <div className="modal-buttons">
                <button type="submit" className="btn-send">
                  Надіслати
                </button>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowForm(false)}
                >
                  Закрити
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {thankYou && (
        <div className="thankyou-popup">
          <div className="thankyou-content">
            <h4>Дякуємо 💛</h4>
            <p>Ми з вами зв’яжемось найближчим часом!</p>
          </div>
        </div>
      )}

      <FindUsSection />
    </>
  );
};

export default ServicesPage;

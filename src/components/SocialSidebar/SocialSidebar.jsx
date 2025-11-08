// src/components/SocialSidebar/SocialSidebar.jsx
import React, { useEffect, useState } from "react";
import "./SocialSidebar.scss";

const SocialSidebar = () => {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;

    const observer = new IntersectionObserver(
      (entries) => setHide(entries[0].isIntersecting),
      { threshold: 0.2 }
    );

    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`social-sidebar ${hide ? "hidden" : ""}`}>
      <a
        href="https://wa.me/380631234567"
        className="icon whatsapp"
        target="_blank"
        rel="noreferrer"
      >
        <i className="fab fa-whatsapp"></i>
      </a>

      <a
        href="https://t.me/yourchannel"
        className="icon telegram"
        target="_blank"
        rel="noreferrer"
      >
        <i className="fab fa-telegram-plane"></i>
      </a>

      <a href="tel:+380631234567" className="icon phone">
        <i className="fas fa-phone"></i>
      </a>
    </div>
  );
};

export default SocialSidebar;

import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import "./NewsSection.scss";

const NewsSection = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const cardsRef = useRef([]);

  const fetchNews = async () => {
    try {
      setIsRefreshing(true);
      const response = await fetch(
        "https://api.rss2json.com/v1/api.json?rss_url=https://logist.today/feed/"
      );
      const data = await response.json();

      if (data.items && Array.isArray(data.items)) {
        const parsedNews = data.items.slice(0, 6).map((item) => {
          const imgMatch = item.content.match(/<img[^>]+src=\"([^\">]+)\"/);
          const image = imgMatch ? imgMatch[1] : item.thumbnail || null;

          return {
            title: item.title,
            link: item.link,
            description: item.description
              .replace(/<[^>]+>/g, "")
              .slice(0, 180) + "...",
            image,
          };
        });

        setNews(parsedNews);
        setLastUpdated(new Date());
      } else {
        setNews([]);
      }
    } catch (error) {
      console.error("❌ Помилка при завантаженні новин:", error);
    } finally {
      setLoading(false);
      setTimeout(() => setIsRefreshing(false), 1500);
    }
  };

  useEffect(() => {
    fetchNews();
    const interval = setInterval(fetchNews, 30 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  // 💡 Анімація при появі картки
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, [news]);

  const formatDate = (date) => {
    return date
      ? date.toLocaleString("uk-UA", {
          day: "2-digit",
          month: "long",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
        })
      : "";
  };

  return (
    <section className="news-section fade-in">
      <h2>Новини логістики</h2>

      {lastUpdated && (
        <motion.div
          className={`update-banner ${isRefreshing ? "refreshing" : ""}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          🕒 <span>Оновлено:</span> {formatDate(lastUpdated)}{" "}
          <span className="highlight">— актуальні новини для вас</span>
          {isRefreshing && <span className="updating"> • оновлюється...</span>}
        </motion.div>
      )}

      {loading ? (
        <p className="loading">Завантаження новин...</p>
      ) : news.length === 0 ? (
        <p className="no-news">Наразі немає доступних новин.</p>
      ) : (
        <div className="news-grid">
          {news.map((item, index) => (
            <article
              key={index}
              className="news-card"
              ref={(el) => (cardsRef.current[index] = el)}
            >
              <a href={item.link} target="_blank" rel="noopener noreferrer">
                {item.image && (
                  <div className="image-wrap">
                    <img src={item.image} alt={item.title} />
                  </div>
                )}
                <div className="news-content">
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="read-more">Читати далі →</span>
                </div>
              </a>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default NewsSection;

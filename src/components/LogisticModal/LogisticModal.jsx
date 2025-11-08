import React, { useState, useEffect } from "react";
import * as XLSX from "xlsx";
import "./LogisticModal.scss";
import logo from "../../assets/services/fox1.png";

const LogisticsModal = ({ isOpen, onClose }) => {
  // 🕒 Поточний час
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);
  const formattedTime = time.toLocaleTimeString("uk-UA", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
  const formattedDate = time.toLocaleDateString("uk-UA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  // 📦 Доставки
  const [deliveries, setDeliveries] = useState(() => {
    const saved = localStorage.getItem("deliveries");
    if (saved) return JSON.parse(saved);
    return [
      {
        id: 1,
        client: "ТОВ 'Альфа Логістик'",
        destination: "Київ → Берлін",
        price: 1200,
        payment: 800,
        status: "in-transit",
        documents: [],
      },
    ];
  });

  const [newDelivery, setNewDelivery] = useState({
    client: "",
    destination: "",
    price: "",
    payment: "",
    status: "pending",
    documents: [],
  });

  useEffect(() => {
    localStorage.setItem("deliveries", JSON.stringify(deliveries));
  }, [deliveries]);

  // 📂 Шаблони для логіста
  const [templates, setTemplates] = useState(() => {
    const saved = localStorage.getItem("templates");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("templates", JSON.stringify(templates));
  }, [templates]);

  // ➕ Додати шаблон
  const handleTemplateUpload = (e) => {
    const files = Array.from(e.target.files);
    const newTemplates = files.map((file) => ({
      id: Date.now() + Math.random(),
      name: file.name,
      url: URL.createObjectURL(file),
    }));
    setTemplates((prev) => [...prev, ...newTemplates]);
  };

  // 🗑️ Видалити шаблон
  const deleteTemplate = (id) => {
    const template = templates.find((t) => t.id === id);
    if (template?.url?.startsWith("blob:")) URL.revokeObjectURL(template.url);
    setTemplates(templates.filter((t) => t.id !== id));
  };

  // ➕ Додати доставку
  const addDelivery = (e) => {
    e.preventDefault();
    setDeliveries([...deliveries, { ...newDelivery, id: Date.now() }]);
    setNewDelivery({
      client: "",
      destination: "",
      price: "",
      payment: "",
      status: "pending",
      documents: [],
    });
  };

  // ❌ Видалити доставку
  const deleteDelivery = (id) => {
    setDeliveries(deliveries.filter((d) => d.id !== id));
  };

  // 📎 Завантажити документи
  const handleFileUpload = (id, files) => {
    setDeliveries(
      deliveries.map((d) =>
        d.id === id
          ? { ...d, documents: [...d.documents, ...Array.from(files)] }
          : d
      )
    );
  };

  // 📊 Розрахунок залишку
  const getRemaining = (price, payment) =>
    Math.max(price - payment, 0).toFixed(2);

  // 📤 Експорт у Excel
  const exportToExcel = () => {
    const data = deliveries.map((d) => ({
      "Клієнт": d.client,
      "Напрямок": d.destination,
      "Ціна (€)": d.price,
      "Оплачено (€)": d.payment,
      "Залишок (€)": getRemaining(d.price, d.payment),
      "Статус":
        d.status === "pending"
          ? "Очікує"
          : d.status === "in-transit"
          ? "У дорозі"
          : "Доставлено",
      "Документів": d.documents.length,
    }));
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Доставки");
    XLSX.writeFile(wb, "swiftfox_deliveries.xlsx");
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="modal-content wide"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        {/* === ШАПКА === */}
        <div className="calc-header">
          <img src={logo} alt="SwiftFox Logo" className="calc-logo" />
          <div className="header-text">
            <h2>Додаток для логіста SwiftFox</h2>
            <p className="time-display">
              {formattedDate}, {formattedTime}
            </p>
          </div>
        </div>

        {/* 📦 Таблиця доставок */}
        <table>
          <thead>
            <tr>
              <th>Клієнт</th>
              <th>Напрямок</th>
              <th>Ціна (€)</th>
              <th>Оплачено (€)</th>
              <th>Залишок</th>
              <th>Статус</th>
              <th>Документи</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {deliveries.map((d, index) => (
              <tr key={d.id} style={{ "--i": index + 1 }}>
                <td>{d.client}</td>
                <td>{d.destination}</td>
                <td>{d.price}</td>
                <td>{d.payment}</td>
                <td>
                  <span className="remaining">
                    {getRemaining(d.price, d.payment)} €
                  </span>
                </td>
                <td>
                  <span className={`status ${d.status}`}>
                    {d.status === "pending"
                      ? "Очікує"
                      : d.status === "in-transit"
                      ? "У дорозі"
                      : "Доставлено"}
                  </span>
                </td>
                <td>
                  <ul className="doc-list">
                    {d.documents.map((file, i) => {
                      if (file instanceof File || file instanceof Blob) {
                        const fileURL = URL.createObjectURL(file);
                        return (
                          <li key={i}>
                            <a
                              href={fileURL}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              📄 {file.name}
                            </a>
                          </li>
                        );
                      }
                      return <li key={i}>📎 {file.name || String(file)}</li>;
                    })}
                  </ul>
                  <input
                    type="file"
                    multiple
                    onChange={(e) => handleFileUpload(d.id, e.target.files)}
                  />
                </td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteDelivery(d.id)}
                  >
                    ✖
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* ➕ Додати доставку */}
        <div className="add-order">
          <h3>Додати нову доставку</h3>
          <form onSubmit={addDelivery} className="form-grid">
            <input
              type="text"
              placeholder="Клієнт"
              value={newDelivery.client}
              onChange={(e) =>
                setNewDelivery({ ...newDelivery, client: e.target.value })
              }
              required
            />
            <input
              type="text"
              placeholder="Напрямок"
              value={newDelivery.destination}
              onChange={(e) =>
                setNewDelivery({ ...newDelivery, destination: e.target.value })
              }
              required
            />
            <input
              type="number"
              placeholder="Ціна (€)"
              value={newDelivery.price}
              onChange={(e) =>
                setNewDelivery({ ...newDelivery, price: e.target.value })
              }
              required
            />
            <input
              type="number"
              placeholder="Оплачено (€)"
              value={newDelivery.payment}
              onChange={(e) =>
                setNewDelivery({ ...newDelivery, payment: e.target.value })
              }
            />
            <select
              value={newDelivery.status}
              onChange={(e) =>
                setNewDelivery({ ...newDelivery, status: e.target.value })
              }
            >
              <option value="pending">Очікує</option>
              <option value="in-transit">У дорозі</option>
              <option value="delivered">Доставлено</option>
            </select>
            <button type="submit" className="add-btn">
              ➕ Додати доставку
            </button>
          </form>
        </div>

        {/* 📤 Експорт */}
        <div className="export-btn-wrapper">
          <button className="export-btn" onClick={exportToExcel}>
            📊 Експортувати в Excel
          </button>
        </div>

        {/* 📂 Папка шаблонів */}
        <div className="templates-folder">
          <h3>📂 Шаблони для логіста</h3>
          <ul>
            {templates.length === 0 && <p>Немає шаблонів поки що</p>}
            {templates.map((t) => (
              <li key={t.id} className="template-item">
                {t.url ? (
                  <a href={t.url} target="_blank" rel="noopener noreferrer">
                    📎 {t.name}
                  </a>
                ) : (
                  <span>📎 {t.name}</span>
                )}
                <button
                  className="small-delete"
                  onClick={() => deleteTemplate(t.id)}
                >
                  ✖
                </button>
              </li>
            ))}
          </ul>

          <div className="upload-section">
            <label className="upload-btn">
              ➕ Додати шаблон
              <input
                type="file"
                multiple
                onChange={handleTemplateUpload}
                style={{ display: "none" }}
              />
            </label>
          </div>
        </div>

        {/* ❌ Закрити */}
        <button className="close-btn" onClick={onClose}>
          Закрити
        </button>
      </div>
    </div>
  );
};

export default LogisticsModal;

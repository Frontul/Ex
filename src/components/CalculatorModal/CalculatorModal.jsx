import React, { useEffect, useMemo, useState } from "react";
import "./CalculatorModal.scss";
import foxLogo from "../../assets/services/fox1.png";

const CURRENCY_RATES = {
  EUR: 1,
  USD: 1.07,
  UAH: 42,
};

const TRANSPORT_OPTIONS = [
  { value: "авто", label: "🚚 Авто", coef: 0.8, days: [4, 7] },
  { value: "авіа", label: "✈️ Авіа", coef: 3.5, days: [2, 4], volumetric: 167 },
  { value: "море", label: "🚢 Море", coef: 0.25, days: [15, 30] },
  { value: "залізниця", label: "🚆 Залізниця", coef: 0.5, days: [6, 12] },
];

const toRange = ([min, max]) => Math.round(min + (max - min) * 0.6);
const formatNumber = (n) => n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const LAST_KEY = "swiftfox_last_quote_v1";

const CalculatorModal = ({ isOpen, onClose }) => {
  const [form, setForm] = useState({
    from: "",
    to: "",
    weight: "",
    volume: "",
    transport: "авто",
    currency: "EUR",
  });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [saved, setSaved] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(LAST_KEY);
      if (raw) setSaved(JSON.parse(raw));
    } catch {
      /* ignore */
    }
  }, []);

  const selectedTransport = useMemo(
    () => TRANSPORT_OPTIONS.find((t) => t.value === form.transport),
    [form.transport]
  );

  const convert = (eur) => {
    const rate = CURRENCY_RATES[form.currency] || 1;
    return eur * rate;
  };

  const calcCost = () => {
    const w = parseFloat(form.weight || "0");
    const v = parseFloat(form.volume || "0");
    const coef = selectedTransport.coef;

    let chargeableWeight = w;
    if (selectedTransport.volumetric && v > 0) {
      const volumetricKg = v * selectedTransport.volumetric;
      chargeableWeight = Math.max(w, volumetricKg);
    }

    const base = chargeableWeight * coef;
    const routeFactor =
      form.from.trim().toLowerCase() === form.to.trim().toLowerCase() ? 1 : 1.12;
    return Math.max(25, base * routeFactor);
  };

  const calculate = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const eur = calcCost();
      const cost = convert(eur);
      const days = toRange(selectedTransport.days);

      const res = {
        cost: Math.round(cost),
        currency: form.currency,
        days,
        meta: {
          from: form.from,
          to: form.to,
          weight: form.weight,
          volume: form.volume,
          transport: form.transport,
          eur: Math.round(eur),
        },
      };
      setResult(res);
      setLoading(false);
    }, 800);
  };

  const saveLast = () => {
    try {
      const payload = { form, result, time: new Date().toISOString() };
      localStorage.setItem(LAST_KEY, JSON.stringify(payload));
      setSaved(payload);
    } catch {
      /* ignore */
    }
  };

  const loadLast = () => {
    if (!saved) return;
    setForm(saved.form);
    setResult(saved.result);
  };

  const resetForm = () => {
    setForm({
      from: "",
      to: "",
      weight: "",
      volume: "",
      transport: "авто",
      currency: "EUR",
    });
    setResult(null);
    setLoading(false);
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="calc-modal"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
      >
        <div className="calc-header top-centered">
          <img src={foxLogo} alt="SwiftFox Logo" className="calc-logo" />
          <h2>Калькулятор SwiftFox</h2>
        </div>
        <hr className="calc-divider" />

        {saved && (
          <div className="last-quote">
            <button className="ghost" onClick={loadLast}>
              ⏪ Останній розрахунок: {saved.form.from} → {saved.form.to} (
              {saved.form.transport})
            </button>
          </div>
        )}

        <form onSubmit={calculate} className="calc-form">
          <div className="row">
            <div className="field">
              <label>Звідки</label>
              <input
                type="text"
                placeholder="Місто / країна"
                required
                value={form.from}
                onChange={(e) => setForm({ ...form, from: e.target.value })}
              />
            </div>
            <div className="field">
              <label>Куди</label>
              <input
                type="text"
                placeholder="Місто / країна"
                required
                value={form.to}
                onChange={(e) => setForm({ ...form, to: e.target.value })}
              />
            </div>
          </div>

          <div className="row">
            <div className="field">
              <label>Вага, кг</label>
              <input
                type="number"
                min="0"
                step="0.1"
                placeholder="напр. 120"
                required
                value={form.weight}
                onChange={(e) => setForm({ ...form, weight: e.target.value })}
              />
            </div>

            <div className="field">
              <label>
                Об’єм, м³ <span className="muted">(опц.)</span>
              </label>
              <input
                type="number"
                min="0"
                step="0.01"
                placeholder="напр. 1.2"
                value={form.volume}
                onChange={(e) => setForm({ ...form, volume: e.target.value })}
              />
            </div>
          </div>

          <div className="row">
            <div className="field">
              <label>Транспорт</label>
              <select
                value={form.transport}
                onChange={(e) => setForm({ ...form, transport: e.target.value })}
              >
                {TRANSPORT_OPTIONS.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
              {selectedTransport?.volumetric && (
                <div className="hint">
                  ✈️ Для авіа враховуємо <b>об’ємну вагу</b> (м³ ×{" "}
                  {selectedTransport.volumetric})
                </div>
              )}
            </div>

            <div className="field">
              <label>Валюта</label>
              <select
                value={form.currency}
                onChange={(e) => setForm({ ...form, currency: e.target.value })}
              >
                <option value="EUR">€ EUR</option>
                <option value="USD">$ USD</option>
                <option value="UAH">₴ UAH</option>
              </select>
            </div>
          </div>

          <div className="actions">
            <button type="button" className="secondary" onClick={resetForm}>
              Очистити
            </button>
            <button type="submit" className="primary glow">
              Розрахувати
            </button>
          </div>
        </form>

        {loading && (
          <div className="loading">
            <div className="spinner" />
            <p>Обчислюємо оптимальний тариф…</p>
          </div>
        )}

        {result && !loading && (
          <div className="result-card">
            <div className="price">
              💰 {formatNumber(result.cost)} {result.currency}
            </div>
            <div className="eta">
              ⏱️ Орієнтовний термін: {result.days} днів
            </div>

            <div className="meta">
              <span>
                Маршрут: <b>{result.meta.from}</b> → <b>{result.meta.to}</b>
              </span>
              <span>
                Вага: <b>{result.meta.weight} кг</b>
                {result.meta.volume
                  ? `, Об’єм: ${result.meta.volume} м³`
                  : ""}
              </span>
              <span>
                Транспорт: <b>{result.meta.transport}</b>
              </span>
              <span className="muted">
                База (EUR): ~{formatNumber(result.meta.eur)}
              </span>
            </div>

            <div className="result-actions">
              <button className="ghost" onClick={saveLast}>
                💾 Зберегти
              </button>
              <button
                className="accent"
                onClick={() =>
                  alert("Дякуємо! Наш менеджер зв’яжеться з вами найближчим часом.")
                }
              >
                ✉️ Надіслати запит
              </button>
            </div>
          </div>
        )}

        <button className="close-x" onClick={onClose} aria-label="Закрити">
          ✕
        </button>
      </div>
    </div>
  );
};

export default CalculatorModal;

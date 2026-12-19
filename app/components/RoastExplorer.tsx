"use client";

import { useState } from "react";
import { Flame } from "lucide-react";
import { motion } from "framer-motion";

const ORIGINS = [
  {
    id: "sidama",
    label: "Sidama Natural",
    country: "Ethiopia · 2,100m",
    roast: "Light-Medium · 198°C Drop",
    notes: "Wild blueberry, bergamot blossom, and silky dark honey.",
    metrics: [
      { name: "Acidity", value: 86 },
      { name: "Sweetness", value: 92 },
      { name: "Body", value: 72 },
      { name: "Aroma", value: 95 },
    ],
  },
  {
    id: "huila",
    label: "Huila Washed",
    country: "Colombia · 1,850m",
    roast: "Medium · 204°C Drop",
    notes: "Toasted caramel, red plum, and velvety milk chocolate.",
    metrics: [
      { name: "Acidity", value: 68 },
      { name: "Sweetness", value: 88 },
      { name: "Body", value: 84 },
      { name: "Aroma", value: 86 },
    ],
  },
  {
    id: "antigua",
    label: "Antigua Reserve",
    country: "Guatemala · 1,650m",
    roast: "Medium-Dark · 210°C Drop",
    notes: "Roasted hazelnut, dark cacao nibs, and brown-butter finish.",
    metrics: [
      { name: "Acidity", value: 52 },
      { name: "Sweetness", value: 80 },
      { name: "Body", value: 94 },
      { name: "Aroma", value: 89 },
    ],
  },
] as const;

export default function RoastExplorer() {
  const [selectedId, setSelectedId] = useState<(typeof ORIGINS)[number]["id"]>("huila");
  const current = ORIGINS.find((o) => o.id === selectedId) ?? ORIGINS[1];

  return (
    <div className="roast-explorer">
      <div className="roast-tabs" role="tablist" aria-label="Single origin roast profiles">
        {ORIGINS.map((origin) => {
          const isActive = origin.id === selectedId;
          return (
            <button
              key={origin.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`roast-tab${isActive ? " is-active" : ""}`}
              onClick={() => setSelectedId(origin.id)}
            >
              {isActive && (
                <motion.span
                  layoutId="roast-active-pill"
                  className="roast-tab__pill"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {origin.label}
            </button>
          );
        })}
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, fontSize: 12 }}>
        <strong style={{ letterSpacing: "0.08em", textTransform: "uppercase" }}>
          <Flame size={13} style={{ display: "inline", verticalAlign: "-2px", marginRight: 4, color: "var(--terracotta)" }} />
          {current.country}
        </strong>
        <span style={{ color: "var(--terracotta)", fontWeight: 700 }}>{current.roast}</span>
      </div>

      <p style={{ fontSize: 13.5, color: "var(--muted)", margin: "8px 0 0" }}>{current.notes}</p>

      <div className="flavor-bars">
        {current.metrics.map((metric) => (
          <div className="flavor-bar-row" key={metric.name}>
            <span>{metric.name}</span>
            <div className="flavor-bar-track">
              <motion.div
                className="flavor-bar-fill"
                initial={false}
                animate={{ width: `${metric.value}%` }}
                transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <span style={{ textAlign: "right", color: "var(--muted)" }}>{metric.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

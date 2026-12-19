"use client";

import Image from "next/image";
import { useState } from "react";
import { Plus, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { CoffeeItem } from "../data/coffeeMenu";

const MILKS = ["Whole Dairy", "Barista Oat (+$0.50)", "Almond (+$0.50)"] as const;
const SIZES = ["Regular (8 oz)", "Large (12 oz, +$0.75)"] as const;

export default function MenuQuickViewModal({
  item,
  onClose,
  onAddCustomized,
}: {
  item: CoffeeItem | null;
  onClose: () => void;
  onAddCustomized: (item: CoffeeItem, customLabel: string, extraPrice: number) => void;
}) {
  const [milk, setMilk] = useState<(typeof MILKS)[number]>("Barista Oat (+$0.50)");
  const [size, setSize] = useState<(typeof SIZES)[number]>("Regular (8 oz)");

  const isDrink = item?.category === "Espresso & Hot" || item?.category === "Iced & Cold Brew";
  const extraPrice =
    (isDrink && milk !== "Whole Dairy" ? 0.5 : 0) + (isDrink && size.startsWith("Large") ? 0.75 : 0);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`Customize ${item.name}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            className="quickview-card"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
          >
            <div className="quickview-media">
              <Image src={item.image} alt={item.name} fill sizes="360px" />
            </div>

            <div style={{ padding: 26, display: "flex", flexDirection: "column", gap: 14 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
                <div>
                  <span style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.14em", color: "var(--terracotta)", textTransform: "uppercase" }}>
                    {item.category}
                  </span>
                  <h3 style={{ fontFamily: "var(--font-serif-display)", fontSize: 28, lineHeight: 1.1, margin: "4px 0 0" }}>
                    {item.name}
                  </h3>
                </div>
                <button type="button" className="qty-btn" onClick={onClose} aria-label="Close customization modal">
                  <X size={16} />
                </button>
              </div>

              <p style={{ fontSize: 14, color: "var(--muted)", margin: 0 }}>{item.description}</p>

              {isDrink && (
                <>
                  <div>
                    <strong style={{ display: "block", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>
                      Milk Choice
                    </strong>
                    <div className="option-chips">
                      {MILKS.map((m) => (
                        <button
                          key={m}
                          type="button"
                          className={`option-chip${milk === m ? " is-selected" : ""}`}
                          onClick={() => setMilk(m)}
                        >
                          {m}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <strong style={{ display: "block", fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: 8 }}>
                      Cup Size
                    </strong>
                    <div className="option-chips">
                      {SIZES.map((s) => (
                        <button
                          key={s}
                          type="button"
                          className={`option-chip${size === s ? " is-selected" : ""}`}
                          onClick={() => setSize(s)}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              <div style={{ marginTop: "auto", paddingTop: 14, borderTop: "1px solid var(--line)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
                <strong style={{ fontSize: 20, color: "var(--terracotta)" }}>
                  ${(item.price + extraPrice).toFixed(2)}
                </strong>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => {
                    const summary = isDrink ? `${size.split(" ")[0]} · ${milk.split(" (")[0]}` : "Standard";
                    onAddCustomized(item, summary, extraPrice);
                    onClose();
                  }}
                >
                  <Plus size={15} /> Add to Tray
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

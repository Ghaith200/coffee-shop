"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion, useSpring } from "framer-motion";

export function PreloaderCurtain() {
  const [visible, setVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return;
    const t = window.setTimeout(() => setVisible(false), 780);
    return () => window.clearTimeout(t);
  }, [reduceMotion]);

  if (reduceMotion) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="preloader-curtain"
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] } }}
          aria-hidden="true"
        >
          <div className="preloader-inner">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              style={{
                fontFamily: "var(--font-serif-display)",
                fontSize: 34,
                letterSpacing: "0.14em",
                textTransform: "uppercase",
              }}
            >
              Cafe House
            </motion.span>
            <div className="preloader-bar">
              <motion.div
                className="preloader-bar__fill"
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
            <span style={{ fontSize: 10, letterSpacing: "0.28em", color: "var(--gold)" }}>
              ROASTERY &amp; ESPRESSO BAR
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(false);
  const [hidden, setHidden] = useState(true);

  const x = useSpring(-100, { stiffness: 420, damping: 32, mass: 0.4 });
  const y = useSpring(-100, { stiffness: 420, damping: 32, mass: 0.4 });

  useEffect(() => {
    if (reduceMotion) return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    const onMove = (e: MouseEvent) => {
      setHidden(false);
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("a, button, input, select, [data-cursor='expand']");
      setActive(Boolean(interactive));
    };

    const onLeave = () => setHidden(true);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reduceMotion, x, y]);

  if (reduceMotion || hidden) return null;

  return (
    <motion.div
      className={`custom-cursor${active ? " is-active" : ""}`}
      style={{ x, y }}
      aria-hidden="true"
    />
  );
}

export function MagneticButton({
  children,
  className = "",
  onClick,
  href,
  type = "button",
  style,
}: {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
  type?: "button" | "submit";
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const x = useSpring(0, { stiffness: 260, damping: 18 });
  const y = useSpring(0, { stiffness: 260, damping: 18 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.22;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
    x.set(dx);
    y.set(dy);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      style={{ display: "inline-block", x, y }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileTap={reduceMotion ? undefined : { scale: 0.96 }}
    >
      {href ? (
        <a href={href} className={className} onClick={onClick} style={style}>
          {children}
        </a>
      ) : (
        <button type={type} className={className} onClick={onClick} style={style}>
          {children}
        </button>
      )}
    </motion.div>
  );
}

export function TiltCard({
  children,
  className = "",
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 240, damping: 24 });
  const rotateY = useSpring(0, { stiffness: 240, damping: 24 });

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateX.set(-py * 7);
    rotateY.set(px * 7);
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{
        ...style,
        transformPerspective: 900,
        rotateX,
        rotateY,
      }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}

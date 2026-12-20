
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "./WishStar.css";

export default function WishStar({ onComplete }) {
  const [pressed, setPressed] = useState(false);
  const [charged, setCharged] = useState(false);
  const [progress, setProgress] = useState(0);
  const [exploding, setExploding] = useState(false);
  const [waveOrigin, setWaveOrigin] = useState({ x: 0, y: 0 });

  const starRef = useRef(null);
  const timer = useRef(null);
  const frame = useRef(null);
  const startTime = useRef(0);
  const completed = useRef(false);

  const duration = 1400;

  const clearCharge = () => {
    clearTimeout(timer.current);
    cancelAnimationFrame(frame.current);
    timer.current = null;
    frame.current = null;
  };

  const updateProgress = () => {
    if (completed.current) return;

    const value = Math.min(
      (performance.now() - startTime.current) / duration,
      1
    );

    setProgress(value);

    if (value < 1) {
      frame.current = requestAnimationFrame(updateProgress);
    }
  };

  const startExplosion = () => {
    if (completed.current) return;

    completed.current = true;
    clearCharge();

    const rect = starRef.current?.getBoundingClientRect();

    if (rect) {
      setWaveOrigin({
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2
      });
    }

    setPressed(false);
    setCharged(true);
    setProgress(1);
    setExploding(true);

    setTimeout(() => {
      onComplete?.();
    }, 1150);
  };

  const startPress = (event) => {
    event.preventDefault();

    if (completed.current || timer.current) return;

    setPressed(true);
    startTime.current = performance.now();

    frame.current = requestAnimationFrame(updateProgress);

    timer.current = setTimeout(() => {
      startExplosion();
    }, duration);
  };

  const endPress = (event) => {
    event?.preventDefault?.();

    if (completed.current || !timer.current) return;

    clearCharge();
    setPressed(false);
    setProgress(0);
  };

  return (
    <>
      <div
        ref={starRef}
        className={`wish-star ${pressed ? "is-pressed" : ""} ${
          charged ? "is-charged" : ""
        } ${exploding ? "is-exploding" : ""}`}
        onPointerDown={startPress}
        onPointerUp={endPress}
        onPointerLeave={endPress}
        onPointerCancel={endPress}
        onContextMenu={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
        role="button"
        tabIndex={0}
        aria-label="Удерживай звезду"
        style={{ touchAction: "none", userSelect: "none" }}
      >
        <div className="star-aura" />
        <div className="star-halo" />

        <div className="star-ring">
          <div
            className="star-ring-progress"
            style={{
              background: `conic-gradient(
                from -90deg,
                white ${progress * 360}deg,
                rgba(255,255,255,.08) ${progress * 360}deg
              )`
            }}
          />
        </div>

        <motion.img
          className="star-image"
          src="/star.png"
          alt=""
          draggable="false"
          animate={
            exploding
              ? { opacity: 0, filter: "brightness(3)", scale: 1 }
              : pressed
              ? { filter: "brightness(1.35)", scale: 1.035 }
              : { rotate: [0, 2, -2, 0], scale: 1 }
          }
          transition={{
            duration: exploding ? 0.3 : pressed ? 0.4 : 5,
            repeat: pressed || exploding ? 0 : Infinity,
            ease: "easeInOut"
          }}
        />

        <div className="star-sparkles">
          {Array.from({ length: 14 }).map((_, i) => (
            <span key={i} style={{ "--i": i }} />
          ))}
        </div>

        <div className="star-progress">
          <div
            className="star-progress-fill"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>

      <AnimatePresence>
        {exploding && (
          <motion.div
            className="wave-overlay"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            style={{
              "--wave-x": `${waveOrigin.x}px`,
              "--wave-y": `${waveOrigin.y}px`
            }}
          >
            <motion.div
              className="shockwave shockwave-main"
              initial={{ scale: 0.015, opacity: 0 }}
              animate={{ scale: 30, opacity: [0, 1, 0.8, 0] }}
              transition={{
                duration: 1.05,
                times: [0, 0.12, 0.55, 1],
                ease: [0.16, 1, 0.3, 1]
              }}
            />

            <motion.div
              className="shockwave shockwave-glow"
              initial={{ scale: 0.01, opacity: 0 }}
              animate={{ scale: 30, opacity: [0, 0.95, 0.7, 0] }}
              transition={{
                duration: 1.25,
                times: [0, 0.18, 0.6, 1],
                ease: [0.16, 1, 0.3, 1]
              }}
            />

            <motion.div
              className="shockwave-core"
              initial={{ opacity: 0, scale: 0.1 }}
              animate={{
                opacity: [0, 1, 1, 0],
                scale: [0.1, 1.3, 2, 3]
              }}
              transition={{ duration: 0.75, ease: "easeOut" }}
            />

            <motion.div
              className="wave-white"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0, 1, 1] }}
              transition={{
                duration: 1.15,
                times: [0, 0.48, 0.82, 1],
                ease: "easeInOut"
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

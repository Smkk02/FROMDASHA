
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import WishStar from "./WishStar";
import "./App.css";

function Lily({ className = "" }) {
  return (
    <div className={`lily ${className}`} aria-hidden="true">
      <div className="lily-stem" />
      <div className="lily-leaf lily-leaf-one" />
      <div className="lily-leaf lily-leaf-two" />
      <div className="lily-flower">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <span key={n} className={`petal petal-${n}`} />
        ))}
        <span className="lily-center" />
      </div>
    </div>
  );
}

function CuteKitten({ className = "" }) {
  return (
    <div className={`kitten ${className}`} aria-hidden="true">
      <div className="kitten-tail" />
      <div className="kitten-body" />
      <div className="kitten-head">
        <div className="kitten-ear ear-left" />
        <div className="kitten-ear ear-right" />
        <div className="kitten-face">
          <span className="kitten-eye eye-left" />
          <span className="kitten-eye eye-right" />
          <span className="kitten-nose" />
          <span className="kitten-mouth" />
          <span className="kitten-cheek cheek-left" />
          <span className="kitten-cheek cheek-right" />
        </div>
      </div>
      <div className="kitten-paw paw-left" />
      <div className="kitten-paw paw-right" />
    </div>
  );
}

function fadeOutMusic() {
  const audioElements = document.querySelectorAll("audio");

  audioElements.forEach((audio) => {
    const startVolume = audio.volume;
    const startTime = performance.now();
    const duration = 1800;

    function fade(time) {
      const progress = Math.min((time - startTime) / duration, 1);
      audio.volume = Math.max(0, startVolume * (1 - progress));

      if (progress < 1) {
        requestAnimationFrame(fade);
      } else {
        audio.pause();
        audio.volume = startVolume;
      }
    }

    requestAnimationFrame(fade);
  });
}

function IntroScreen({ onComplete }) {
  return (
    <motion.section
      className="intro-screen"
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{
        opacity: 0,
        scale: 1.045,
        filter: "blur(14px)",
        transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] },
      }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
    >
      <Lily className="lily-left" />
      <Lily className="lily-right" />

      <CuteKitten className="kitten-left" />
      <CuteKitten className="kitten-right" />

      <div className="greeting-content">
        <motion.h1
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 1 }}
        >
          Дашуля,
          <span>с днём рождения</span>
        </motion.h1>

        <motion.div
          className="star-wrapper"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.9 }}
        >
          <WishStar onComplete={onComplete} />
        </motion.div>
      </div>
    </motion.section>
  );
}

function MainScreen() {
  const [activeSection, setActiveSection] = useState("Главная");

  const sections = ["Главная", "Воспоминания", "Письмо"];

  return (
    <motion.main
      className="main-screen"
      initial={{ opacity: 0, y: 28, filter: "blur(12px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
    >
      <header className="main-header">
        <div className="header-mark">Д.</div>

        <nav className="main-nav">
          {sections.map((section) => (
            <button
              key={section}
              className={activeSection === section ? "nav-active" : ""}
              onClick={() => setActiveSection(section)}
            >
              {section}
            </button>
          ))}
        </nav>
      </header>

      <AnimatePresence mode="wait">
        <motion.section
          key={activeSection}
          className="main-content"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.55 }}
        >
          {activeSection === "Главная" && (
            <div className="home-section">
              <span className="eyebrow">СЕГОДНЯ ТВОЙ ДЕНЬ</span>
              <h2>
                Этот день
                <br />
                <em>только твой.</em>
              </h2>
              <p>
                Пусть в жизни будет как можно больше моментов,
                которые хочется сохранить навсегда.
              </p>
              <div className="home-decoration">
                <Lily className="main-lily" />
              </div>
            </div>
          )}

          {activeSection === "Воспоминания" && (
            <div className="memory-section">
              <span className="eyebrow">МАЛЕНЬКАЯ КОЛЛЕКЦИЯ</span>
              <h2>Тёплые моменты</h2>
              <p>
                Здесь будут фотографии, истории и моменты,
                которые хочется пересматривать снова и снова.
              </p>
              <div className="memory-placeholder">
                <span>Место для ваших фотографий</span>
              </div>
            </div>
          )}

          {activeSection === "Письмо" && (
            <div className="letter-section">
              <span className="eyebrow">НЕСКОЛЬКО СЛОВ ДЛЯ ТЕБЯ</span>
              <h2>Дорогая Дашуля,</h2>
              <p>
                Желаю тебе искреннего счастья, спокойствия,
                исполнения самых заветных желаний и людей рядом,
                с которыми можно быть собой.
              </p>
              <p>
                Пусть впереди будет много красивых дней,
                неожиданных радостей и поводов улыбаться.
              </p>
              <div className="letter-signature">С любовью.</div>
            </div>
          )}
        </motion.section>
      </AnimatePresence>

      <footer className="main-footer">
        <span>Сделано с теплом</span>
        <span className="footer-star">✳</span>
      </footer>
    </motion.main>
  );
}

export default function App() {
  const [showMain, setShowMain] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!leaving) return;

    fadeOutMusic();

    const timeout = setTimeout(() => {
      setShowMain(true);
    }, 650);

    return () => clearTimeout(timeout);
  }, [leaving]);

  return (
    <div className="birthday-site">
      <div className="background-grain" />
      <div className="soft-light light-one" />
      <div className="soft-light light-two" />

      <AnimatePresence mode="wait">
        {!showMain ? (
          <IntroScreen
            key="intro"
            onComplete={() => setLeaving(true)}
          />
        ) : (
          <MainScreen key="main" />
        )}
      </AnimatePresence>
    </div>
  );
}

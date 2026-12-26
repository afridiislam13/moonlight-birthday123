import { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";

import Loading from "./components/Loading";
import PauseOverlay from "./components/PauseOverlay";
import Intro from "./components/Intro";
import Sketch from "./components/Sketch";
import MemoryIntro from "./components/MemoryIntro";
import BeautifulIntro from "./components/BeautifulIntro";
import Beautiful from "./components/Beautiful";
import Envelope from "./components/Envelope";
import Fun2 from "./components/Fun2";
import Memories from "./components/Memories";
import Letter from "./components/Letter";
import Birthday from "./components/Birthday";
import Moon from "./components/Moon";
import Ending from "./components/Ending";

import birthdayMusic from "./assets/music/birthday.mp3";

import "./styles/main.css";

function App() {
  const [scene, setScene] = useState("loading");
  const [paused, setPaused] = useState(false);

  const audioRef = useRef(null);

  // -----------------------------
  // Global Pause / Resume Audio
  // -----------------------------
  useEffect(() => {
    if (!audioRef.current) return;

    if (paused) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
  }, [paused]);

  // -----------------------------
  // Start Music After Loading
  // -----------------------------
  useEffect(() => {
    if (scene !== "loading" && audioRef.current && !paused) {
      audioRef.current.play().catch(() => {
        console.log("Autoplay blocked.");
      });
    }
  }, [scene, paused]);

  return (
    <>
      {/* Background Music */}
      <audio
        ref={audioRef}
        src={birthdayMusic}
        loop
        preload="auto"
      />

      {/* Global Pause Button */}
      <PauseOverlay
        paused={paused}
        onToggle={() => setPaused((prev) => !prev)}
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={scene}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {scene === "loading" && (
            <Loading
              paused={paused}
              onComplete={() => setScene("intro")}
            />
          )}

          {scene === "intro" && (
            <Intro
              paused={paused}
              onNext={() => setScene("sketch")}
            />
          )}

          {scene === "sketch" && (
            <Sketch
              paused={paused}
              onNext={() => setScene("fun2")}
            />
          )}

          {scene === "fun2" && (
            <Fun2
              paused={paused}
              onNext={() => setScene("memoryIntro")}
            />
          )}

          {scene === "memoryIntro" && (
            <MemoryIntro
              paused={paused}
              onNext={() => setScene("memories")}
            />
          )}

          {scene === "memories" && (
            <Memories
              paused={paused}
              onNext={() => setScene("beautifulIntro")}
            />
          )}

          {scene === "beautifulIntro" && (
            <BeautifulIntro
              paused={paused}
              onNext={() => setScene("beautiful")}
            />
          )}

          {scene === "beautiful" && (
            <Beautiful
              paused={paused}
              onNext={() => setScene("envelope")}
            />
          )}

          {scene === "envelope" && (
            <Envelope
              paused={paused}
              onOpen={() => setScene("letter")}
            />
          )}

          {scene === "letter" && (
            <Letter
              paused={paused}
              onNext={() => setScene("birthday")}
            />
          )}

          {scene === "birthday" && (
            <Birthday
              paused={paused}
              onNext={() => setScene("moon")}
            />
          )}

          {scene === "moon" && (
            <Moon
              paused={paused}
              onNext={() => setScene("ending")}
            />
          )}

          {scene === "ending" && (
            <Ending
              paused={paused}
            />
          )}
        </motion.div>
      </AnimatePresence>
    </>
  );
}

export default App;
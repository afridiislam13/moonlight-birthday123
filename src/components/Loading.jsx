import { useEffect, useState } from "react";
import "../styles/loading.css";
import moon from "../assets/images/moon.png";

function Loading({ onComplete, paused }) {

  const [progress, setProgress] = useState(0);

  useEffect(() => {

    if (paused) return;

    const interval = setInterval(() => {

      setProgress((prev) => {

        if (prev >= 100) {

          clearInterval(interval);

          setTimeout(() => {

            if (onComplete) {
              onComplete();
            }

          }, 500);

          return 100;
        }

        return prev + 1;

      });

    }, 25);

    return () => clearInterval(interval);

  }, [paused, onComplete]);

  return (

    <section className="loading-screen">

      <div className="loading-fog"></div>

      <img
        src={moon}
        alt="Moon"
        className="loading-moon"
      />

      <h1 className="loading-title">
        Moonlight
      </h1>

      <h2 className="loading-subtitle">
        A Birthday Story
      </h2>

      <h3 className="loading-name">
        for Tamanna
      </h3>

      <p className="loading-text">
        ✨ Loading memories...
      </p>

      <div className="progress-number">
        {progress}%
      </div>

      <div className="progress-bar">

        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        />

      </div>

    </section>

  );

}

export default Loading;
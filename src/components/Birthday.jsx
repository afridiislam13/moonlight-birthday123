import { useState, useEffect } from "react";
import "../styles/birthday.css";
import Stars from "./Stars";
import final from "../assets/images/final.jpg";
import Confetti from "react-confetti";

function Birthday({ onNext, paused }) {

  const [showButton, setShowButton] = useState(false);

  useEffect(() => {

    if (paused) return;

    const timer = setTimeout(() => {

      setShowButton(true);

    }, 5000);

    return () => clearTimeout(timer);

  }, [paused]);

  return (

    <section className="birthday">

      <Confetti
        width={window.innerWidth}
        height={window.innerHeight}
        numberOfPieces={300}

        recycle={!paused}

        gravity={0.25}
        wind={0}
        tweenDuration={5000}

        colors={[
          "#FFFFFF",
          "#FFF5C3",
          "#FFE28A",
          "#FFD86B",
          "#F8E16C"
        ]}
      />

      <Stars />

      <div className="birthday-content">

        <h1>Happy Birthday</h1>

        <h2>Tamanna</h2>

        <h3>28 January 2001</h3>

        <img
          src={final}
          alt="Birthday"
          className="birthday-photo"
        />

        {showButton && (

          <button
            className="continue-btn"
            onClick={onNext}
          >
            🌙 Continue
          </button>

        )}

      </div>

    </section>

  );

}

export default Birthday;
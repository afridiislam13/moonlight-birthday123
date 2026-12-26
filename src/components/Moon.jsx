import { useEffect } from "react";
import "../styles/moon.css";
import moon from "../assets/images/moon.png";
import Stars from "./Stars";

function Moon({ onNext, paused }) {

  useEffect(() => {

    if (paused) return;

    const timer = setTimeout(() => {

      onNext();

    }, 20000);

    return () => clearTimeout(timer);

  }, [paused, onNext]);

  return (

    <section className="moon-page">

      <Stars />

      <img
        src={moon}
        alt="Moon"
        className="moon-page-moon"
      />

      <div className="message">

        <h2>Happy 25th Birthday, Tamanna. 💖</h2>

        <p>
          May this year bring you peaceful mountain mornings,
          beautiful sunsets, new adventures,
          <br />
          and countless reasons to smile.
        </p>

        <p>
          May every dream you hold find its way to reality.
        </p>

        <p>
          Thank you for being such an important part of my life.
        </p>

        <p className="final-line">
          I hope this little story made you smile.
        </p>

        <div className="wish-message">

          <p>
            There was one little wish in my heart...
          </p>

          <p>
            To come to Asangaon,
            even if it was just for 30 minutes.
          </p>

          <p>
            Only to see your reaction
            <br />
            and your beautiful smile. ❤️
          </p>

        </div>

        <div className="signature">
          — Afridi 🌙
        </div>

      </div>

    </section>

  );

}

export default Moon;
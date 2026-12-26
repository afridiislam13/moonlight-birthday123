import { useEffect } from "react";
import "../styles/sketch.css";
import sketch from "../assets/images/sketch.webp";

function Sketch({ onNext, paused }) {

  useEffect(() => {

    if (paused) return;

    const timer = setTimeout(() => {

      onNext();

    }, 4000);

    return () => clearTimeout(timer);

  }, [paused, onNext]);

  return (

    <section className="sketch">

      <div className="sketch-card">

        <img
          src={sketch}
          alt="Sketch"
          className="sketch-image"
        />

        <h1 className="sketch-caption">
          How about this masterpiece? 🎨😂
        </h1>

      </div>

    </section>

  );

}

export default Sketch;
import { useEffect } from "react";
import "../styles/fun2.css";
import fun2 from "../assets/images/fun2.webp";

function Fun2({ onNext, paused }) {

  useEffect(() => {

    if (paused) return;

    const timer = setTimeout(() => {

      onNext();

    }, 4000);

    return () => clearTimeout(timer);

  }, [paused, onNext]);

  return (

    <section className="fun2">

      <div className="fun2-card">

        <img
          src={fun2}
          alt="Fun2"
          className="fun2-image"
        />

        <p className="fun2-caption">
          তোরে এইভাবেই লাথি মারা উচিত। 😒👊
        </p>

      </div>

    </section>

  );

}

export default Fun2;
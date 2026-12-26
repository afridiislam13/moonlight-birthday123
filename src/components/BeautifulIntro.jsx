import { useEffect } from "react";
import Stars from "./Stars";
import "../styles/beautifulIntro.css";

function BeautifulIntro({ onNext, paused }) {

  useEffect(() => {

    if (paused) return;

    const timer = setTimeout(() => {

      onNext();

    }, 5000);

    return () => clearTimeout(timer);

  }, [paused, onNext]);

  return (

    <section className="beautiful-intro">

      <Stars />

      <p className="small">
        Every story has a favorite chapter...
      </p>

      <h1>Now...</h1>

      <h2>It's your turn. ✨</h2>

    </section>

  );

}

export default BeautifulIntro;
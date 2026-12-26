import { useEffect } from "react";
import Stars from "./Stars";
import "../styles/memoryIntro.css";

function MemoryIntro({ onNext, paused }) {

  useEffect(() => {

    if (paused) return;

    const timer = setTimeout(() => {

      onNext();

    }, 4000);

    return () => clearTimeout(timer);

  }, [paused, onNext]);

  return (

    <section className="memory-intro">

      <Stars />

      <h1>Every photo holds a story...</h1>

      <p>Some stories are worth reliving forever. ❤️</p>

    </section>

  );

}

export default MemoryIntro;
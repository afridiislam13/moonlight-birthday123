import { useEffect, useState } from "react";

import memory1 from "../assets/images/memory1.webp";
import memory2 from "../assets/images/memory2.webp";
import memory3 from "../assets/images/memory3.webp";
import memory4 from "../assets/images/memory4.webp";
import memory5 from "../assets/images/memory5.webp";
import memory6 from "../assets/images/memory6.webp";

import "../styles/memories.css";

const memories = [
  {
    image: memory1,
    caption: "My biggest fan finally got a selfie with me. 😎📸",
  },
  {
    image: memory2,
    caption: "POV: We actually looked good together in this photo. 😂📸",
  },
  {
    image: memory3,
    caption: "Who knew this day would come so fast? 🎓📸",
  },
  {
    image: memory4,
    caption: "Some moments are worth reliving forever. ❤️",
  },
  {
    image: memory5,
    caption: "Some memories are too beautiful to forget. ✨",
  },
  {
    image: memory6,
    caption: "মানাই তো বটে। 😌❤️",
  },
];

function Memories({ onNext, paused }) {

  const [current, setCurrent] = useState(0);

  useEffect(() => {

    if (paused) return;

    const timer = setTimeout(() => {

      if (current < memories.length - 1) {

        setCurrent((prev) => prev + 1);

      } else {

        onNext();

      }

    }, 5000);

    return () => clearTimeout(timer);

  }, [current, paused, onNext]);

  return (

    <section className="memories">

      <div
        className="memory-card"
        key={current}
      >

        <img
          src={memories[current].image}
          alt=""
          className="memory-image"
        />

        <p className="memory-caption">
          {memories[current].caption}
        </p>

      </div>

    </section>

  );

}

export default Memories;
import { useEffect, useState } from "react";
import Stars from "./Stars";
import last1 from "../assets/images/last1.webp";
import last2 from "../assets/images/last2.webp";
import last3 from "../assets/images/last3.webp";

import "../styles/beautiful.css";

const photos = [
  {
    image: last1,
    caption: "Golden light, a good book, and beautiful you. ✨📖",
  },
  {
    image: last2,
    caption: "May the waves always carry your dreams forward. 🌊",
  },
  {
    image: last3,
    caption: " And This one is my favorite. ❤️",
  },
];

function Beautiful({ onNext }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (index < photos.length - 1) {
        setIndex(index + 1);
      } else {
        onNext();
      }
    }, 5000);

    return () => clearTimeout(timer);
  }, [index, onNext]);

  return (
  <section className="beautiful">
    <Stars />
    <div className="photo-card" key={index}>
      <img
        src={photos[index].image}
        alt=""
        className="beautiful-image"
      />

      <p className="beautiful-caption">
        {photos[index].caption}
      </p>
    </div>
  </section>
);
}

export default Beautiful;
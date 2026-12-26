import { useEffect, useState } from "react";
import Stars from "./Stars";
import "../styles/letter.css";

const lines = [
  "Happy Birthday to my favorite person to talk to. ❤️",
  "",
  "Whenever you're around, my day automatically gets better, and everything just feels a little lighter.",
  "",
  "You honestly mean so much to me, and I'm truly grateful for every moment we've shared.",
  "",
  "I hope this year brings you all the happiness you deserve.",
  "May it be filled with fresh mountain air, unforgettable adventures, beautiful sunsets, and countless reasons to smile every single day.",
  "",
  "There are still so many things I want to say...",
  "",
  "But dar lagta hai. 😅",
  "",
  "So for now, I'll just say—",
  "",
  "Happy Birthday, Tamanna. 🌙✨",
  "",
  "Thank you for being such an important part of my life. ❤️"
];

function Letter({ onNext, paused }) {

  const [visible, setVisible] = useState(0);

  useEffect(() => {

    if (paused) return;

    if (visible < lines.length) {

      const timer = setTimeout(() => {

        setVisible((prev) => prev + 1);

      }, 1500);

      return () => clearTimeout(timer);

    }

  }, [visible, paused]);

  return (

    <section className="letter">

      <Stars />

      <div className="paper">

        <h2 className="letter-title">
          Dear Tamanna,
        </h2>

        {lines.slice(0, visible).map((line, index) => (

          <p key={index}>
            {line}
          </p>

        ))}

        {visible === lines.length && (

          <>

            <div className="signature">
              — Afridi 🌙
            </div>

            <div
              className="fold-letter"
              onClick={onNext}
            >
              📜 Fold the letter to continue...
            </div>

          </>

        )}

      </div>

    </section>

  );

}

export default Letter;
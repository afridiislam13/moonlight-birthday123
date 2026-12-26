import "../styles/intro.css";
import Stars from "./Stars";
import moon from "../assets/images/moon.png";

function Intro({ onNext, paused }) {
  return (
    <section className="intro">

      <Stars />

      <img
  src={moon}
  alt="Moon"
  className="intro-moon"
/>

      <div className="overlay"></div>

      <div className="intro-content">

        <h1>Hi Tamanna...</h1>

        <p className="intro-line">
          Every beautiful story
        </p>

        <p className="intro-line">
          begins with a single moment.
        </p>

        <p className="intro-small">
          Tonight,
          <br />
          let me tell you ours.
        </p>

        <button onClick={onNext}>
  💖 Turn the First Page
</button>

      </div>

    </section>
  );
}

export default Intro;
import "../styles/envelope.css";
import Stars from "./Stars";

function Envelope({ onOpen }) {
  return (
    <section className="envelope-page">

    <Stars />

    <div className="moon-glow"></div>

      <div
        className="envelope"
        onClick={onOpen}
      >
        <div className="flap"></div>
        <div className="body"></div>
      </div>

      <p className="envelope-text">
        For you... ❤️
      </p>

    </section>
  );
}

export default Envelope;
import "../styles/ending.css";
import Stars from "./Stars";
import moon from "../assets/images/moon.png";

function Ending() {
  return (
    <section className="ending">

      <Stars />

      <img
        src={moon}
        alt="Moon"
        className="ending-moon"
      />

      <div className="ending-content">

        <h1>Happy Birthday, Tamanna 🌙</h1>

        <p>
          Thank you for taking this little journey.
        </p>

        <p>
          I hope every page made you smile,
          <br />
          just a little.
        </p>

        <p>
          Wishing you a life filled with
          happiness, peace,
          beautiful mountains,
          unforgettable sunsets,
          and dreams that always find you.
        </p>

        <div className="ending-line"></div>

        <h2>
          Maybe this story ends here...
          <br /><br />
          If there is another life...
          <br />
          I hope we'll meet a little earlier,
          <br />
          and choose each other then. 🤍
        </h2>

        <span>
          — Made with ❤️ by Afridi
        </span>

      </div>

    </section>
  );
}

export default Ending;
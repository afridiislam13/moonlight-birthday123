import "../styles/stars.css";

function Stars() {
  const stars = Array.from({ length: 80 });

  return (
    <div className="stars">

      {stars.map((_, i) => (

        <span
          key={i}
          className={`star size-${(i % 3) + 1}`}
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 6}s`,
            animationDuration: `${4 + Math.random() * 6}s`,
          }}
        />

      ))}

      <span className="shooting-star"></span>

    </div>
  );
}

export default Stars;
import "../styles/pause.css";

function PauseOverlay({ paused, onToggle }) {
  return (
    <button
      className="pause-btn"
      onClick={onToggle}
      aria-label={paused ? "Continue Story" : "Pause Story"}
    >
      {paused ? "▶ Continue" : "⏸ Pause"}
    </button>
  );
}

export default PauseOverlay;
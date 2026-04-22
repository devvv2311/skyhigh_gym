import { useState } from "react";
import "./RippleButton.css";

function RippleButton({ children, className = "", type = "button", onClick, ...props }) {
  const [ripples, setRipples] = useState([]);

  const handleClick = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    const ripple = { id: Date.now(), size, x, y };

    setRipples((currentRipples) => [...currentRipples, ripple]);
    window.setTimeout(() => {
      setRipples((currentRipples) =>
        currentRipples.filter((item) => item.id !== ripple.id)
      );
    }, 600);

    if (onClick) {
      onClick(event);
    }
  };

  return (
    <button type={type} className={`ripple-button ${className}`} onClick={handleClick} {...props}>
      <span className="ripple-label">{children}</span>
      <span className="ripple-holder">
        {ripples.map((ripple) => (
          <span
            key={ripple.id}
            className="ripple-wave"
            style={{
              width: ripple.size,
              height: ripple.size,
              left: ripple.x,
              top: ripple.y,
            }}
          />
        ))}
      </span>
    </button>
  );
}

export default RippleButton;


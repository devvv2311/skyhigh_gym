import { Link } from "react-router-dom";
import useScrollValue from "../hooks/useScrollValue";
import "./FloatingJoinButton.css";

function FloatingJoinButton() {
  const scrollY = useScrollValue();

  return (
    <Link
      to="/customize"
      className={`floating-join-button ${scrollY > 300 ? "floating-join-visible" : ""}`}
    >
      Join Now
    </Link>
  );
}

export default FloatingJoinButton;


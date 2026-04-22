import useScrollValue from "../hooks/useScrollValue";
import "./BackToTopButton.css";

function BackToTopButton() {
  const scrollY = useScrollValue();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      className={`back-to-top ${scrollY > 600 ? "back-to-top-visible" : ""}`}
      onClick={scrollToTop}
    >
      ↑
    </button>
  );
}

export default BackToTopButton;


import { useEffect, useState } from "react";
import "./PageTransition.css";

function PageTransition({ children, location }) {
  const [displayChildren, setDisplayChildren] = useState(children);
  const [transitionStage, setTransitionStage] = useState("page-enter");

  useEffect(() => {
    setTransitionStage("page-exit");

    const timeout = window.setTimeout(() => {
      setDisplayChildren(children);
      setTransitionStage("page-enter");
    }, 180);

    return () => window.clearTimeout(timeout);
  }, [children, location.pathname]);

  return <div className={`page-transition ${transitionStage}`}>{displayChildren}</div>;
}

export default PageTransition;


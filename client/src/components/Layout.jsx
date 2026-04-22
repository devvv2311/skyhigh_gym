import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatingJoinButton from "./FloatingJoinButton";
import BackToTopButton from "./BackToTopButton";
import "./Layout.css";

function Layout({ children }) {
  const location = useLocation();
  const showJoinButton = location.pathname === "/" || location.pathname === "/plans";

  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-main">{children}</main>
      <Footer />
      {showJoinButton && <FloatingJoinButton />}
      <BackToTopButton />
    </div>
  );
}

export default Layout;


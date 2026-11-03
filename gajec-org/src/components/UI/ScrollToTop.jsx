import "../../assets/styles/components/UI.css";
import Icon from "./Icon";
import { sectionFromPath } from "../../lib/sections";

const toTop = () => {
  const path = window.location.pathname;
  if (path !== "/" && sectionFromPath(path) !== null) {
    window.history.pushState(null, "", "/");
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const ScrollToTop = () => (
  <button
    type="button"
    className="scroll-top"
    onClick={toTop}
    aria-label="Scroll to top"
  >
    <Icon name="arrow-up" size={16} />
  </button>
);

export default ScrollToTop;

import "../assets/styles/components/CodeFab.css";
import logo from "../assets/logos/gajec-official.png";

// Floating GAJEC logo. Opens the daily coding challenges.
const CodeFab = () => (
  <a href="/code-with-us" className="codefab" aria-label="Code With Us: daily coding challenges">
    <span className="codefab__label" aria-hidden="true">
      <strong>Code With Us</strong>
      <small>New challenges every day</small>
    </span>
    <span className="codefab__logo">
      <img src={logo} alt="" width="36" height="36" />
    </span>
  </a>
);

export default CodeFab;

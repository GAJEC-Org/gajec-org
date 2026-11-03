import "../../assets/styles/components/UI.css";

// Placeholder for a section whose data list is still empty
const EmptyState = ({ title = "Coming soon", text }) => (
  <div className="empty-state">
    <span className="empty-state__dot" aria-hidden="true" />
    <strong>{title}</strong>
    {text && <p>{text}</p>}
  </div>
);

export default EmptyState;

import Icon from "../UI/Icon";

const isLink = (url) => Boolean(url) && url !== "#";

const CertificationCard = ({ cert }) => (
  <article className="cert-card">
    <div className="cert-card__top">
      <span className="cert-card__icon">
        <Icon name="code" size={15} />
      </span>
      <span className="cert-card__cat">{cert.category}</span>
    </div>
    <p className="cert-card__issuer">
      {cert.issuer} · {cert.year}
    </p>
    <h3>{cert.title}</h3>
    {cert.credentialId && (
      <p className="cert-card__id">Credential ID: {cert.credentialId}</p>
    )}
    {isLink(cert.link) && (
      <a
        href={cert.link}
        target="_blank"
        rel="noopener noreferrer"
        className="cert-card__link"
      >
        View Certificate <Icon name="arrow" size={15} />
      </a>
    )}
  </article>
);

export default CertificationCard;


import { useState } from 'react'
import certifications from '../data/certifications'
import './Certifications.css'

function Certifications() {
    const [selectedInstitution, setSelectedInstitution] = useState('Todas')

    const institutions = [
        'Todas',
        ...new Set(certifications.map(cert => cert.institution))
    ]

    const filteredCertifications =
        selectedInstitution === 'Todas'
            ? certifications
            : certifications.filter(
                cert => cert.institution === selectedInstitution
            )

    const totalHours = certifications.reduce(
        (total, cert) => total + (cert.hours || 0),
        0
    )

    return (
        <section id="certificaciones" className="section certifications-section">

            <div className="certifications-header">
                <span className="certifications-eyebrow">
                    APRENDIZAJE CONTINUO
                </span>

                <h2>Certificaciones y formaci&oacute;n complementaria</h2>

                <p>
                    Certificados obtenidos durante mi formaci&oacute;n en
                    programaci&oacute;n, ciberseguridad, inform&aacute;tica
                    y soporte t&eacute;cnico.
                </p>
            </div>

            <div className="certifications-stats">

                <div className="certification-stat">
                    <strong>{certifications.length}</strong>
                    <span>Certificados obtenidos</span>
                </div>

                <div className="certification-stat">
                    <strong>{totalHours}+</strong>
                    <span>Horas de formaci&oacute;n documentadas</span>
                </div>

                <div className="certification-stat">
                    <strong>{institutions.length - 1}</strong>
                    <span>Instituciones</span>
                </div>

            </div>

            <div className="certifications-filters">

                {institutions.map(institution => (
                    <button
                        key={institution}
                        type="button"
                        className={
                            selectedInstitution === institution
                                ? 'certification-filter active'
                                : 'certification-filter'
                        }
                        aria-pressed={selectedInstitution === institution}
                        onClick={() => setSelectedInstitution(institution)}
                    >
                        {institution}
                    </button>
                ))}

            </div>

            <div className="certifications-grid">

                {filteredCertifications.map(cert => (
                    <article className="certification-card" key={cert.id}>

                        <a
                            href={cert.pdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="certification-image"
                            aria-label={`Ver certificado: ${cert.title}`}
                        >
                            <img
                                src={cert.image}
                                alt={`Certificado de ${cert.title}`}
                                loading="lazy"
                            />
                        </a>

                        <div className="certification-content">

                            <div className="certification-tags">
                                <span className="certification-institution">
                                    {cert.institution}
                                </span>

                                <span className="certification-category">
                                    {cert.category}
                                </span>
                            </div>

                            <h3>{cert.title}</h3>

                            <p className="certification-description">
                                {cert.description}
                            </p>

                            <div className="certification-info">

                                <span>{cert.date}</span>

                                {cert.hours !== null && (
                                    <span>{cert.hours} horas</span>
                                )}

                            </div>

                            <p className="certification-type">
                                {cert.type}
                            </p>

                            <a
                                href={cert.pdf}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="certification-view-button"
                            >
                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                    <polyline points="14 2 14 8 20 8" />
                                    <line x1="8" y1="13" x2="16" y2="13" />
                                    <line x1="8" y1="17" x2="16" y2="17" />
                                </svg>

                                Ver certificado
                            </a>

                        </div>

                    </article>
                ))}

            </div>

            <p className="certifications-privacy">
                Los documentos publicados son copias de los certificados
                originales. Algunos datos han sido ocultados para proteger
                la privacidad del titular.
            </p>

        </section>
    )
}

export default Certifications

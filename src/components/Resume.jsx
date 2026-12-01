
import './Resume.css'

function Resume() {
    const cvAvailable = true
    const cvPath = '/documents/cv-nicandro.pdf'

    return (
        <section id="cv" className="section resume-section">

            <div className="resume-heading">

                <span className="section-label">
                    PERFIL PROFESIONAL
                </span>

                <h2>Mi curr&iacute;culum</h2>

                <p>
                    Conoce mi formaci&oacute;n, habilidades
                    y experiencia en proyectos de software.
                </p>

            </div>

            <div className="resume-card">

                <div className="resume-header">

                    <div className="resume-icon">

                        <svg
                            width="38"
                            height="38"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                            <path d="M14 2v6h6" />
                            <path d="M8 13h8" />
                            <path d="M8 17h8" />
                        </svg>

                    </div>

                    <div className="resume-profile">

                        <h3>Nicandro De Los Santos</h3>

                        <h4>Desarrollador de Software Junior</h4>

                        <span>Curr&iacute;culum profesional | PDF</span>

                    </div>

                </div>

                <div className="resume-description">

                    <p>
                        Estudiante de Desarrollo de Software en el
                        Instituto Tecnol&oacute;gico de las Am&eacute;ricas
                        (ITLA), con conocimientos en desarrollo web,
                        aplicaciones m&oacute;viles, backend,
                        bases de datos e integraci&oacute;n de sistemas.
                    </p>

                </div>

                <div className="resume-highlights">

                    <div className="resume-highlight">
                        <strong>13</strong>
                        <span>Proyectos acad&eacute;micos</span>
                    </div>

                    <div className="resume-highlight">
                        <strong>ITLA</strong>
                        <span>Formaci&oacute;n acad&eacute;mica</span>
                    </div>

                    <div className="resume-highlight">
                        <strong>Junior</strong>
                        <span>Perfil profesional</span>
                    </div>

                </div>

                <div className="resume-actions">

                    {cvAvailable ? (
                        <>
                            <a
                                href={cvPath}
                                download="CV-Nicandro-De-Los-Santos.pdf"
                                className="resume-download"
                            >
                                Descargar CV
                            </a>

                            <a
                                href={cvPath}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="resume-preview"
                            >
                                Visualizar CV
                            </a>
                        </>
                    ) : (
                        <>
                            <button
                                type="button"
                                className="resume-download"
                                disabled
                            >
                                Descargar CV
                            </button>

                            <button
                                type="button"
                                className="resume-preview"
                                disabled
                            >
                                Visualizar CV
                            </button>
                        </>
                    )}

                </div>

                {!cvAvailable && (
                    <p className="resume-notice">
                        Curr&iacute;culum disponible pr&oacute;ximamente.
                    </p>
                )}

            </div>

        </section>
    )
}

export default Resume


import './Contact.css'

function Contact() {
    const profiles = [
        {
            title: 'GitHub principal',
            username: 'nicandroItla',
            description:
                'Proyectos de desarrollo de software y repositorios profesionales.',
            url: 'https://github.com/nicandroItla'
        },
        {
            title: 'GitHub secundario',
            username: 'nicandrodls-boop',
            description:
                'Proyectos acad\u00e9micos, ejercicios y pr\u00e1cticas de programaci\u00f3n.',
            url: 'https://github.com/nicandrodls-boop'
        }
    ]

    return (
        <section id="contacto" className="section contact-section">

            <div className="contact-heading">

                <span className="section-label">
                    CONECTEMOS
                </span>

                <h2>Contacto profesional</h2>

                <p>
                    Abierto a oportunidades profesionales,
                    colaboraciones y nuevos proyectos
                    de desarrollo de software.
                </p>

            </div>

            <div className="contact-grid">

                {profiles.map((profile) => (

                    <a
                        key={profile.username}
                        href={profile.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="contact-card"
                    >

                        <div className="contact-icon">

                            <svg
                                width="32"
                                height="32"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                aria-hidden="true"
                            >
                                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58v-2.23c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.08 1.84 1.23 1.84 1.23 1.07 1.83 2.81 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.23-3.22-.12-.3-.53-1.52.12-3.17 0 0 1.01-.32 3.3 1.23A11.5 11.5 0 0 1 12 5.8c1.02 0 2.04.14 3 .4 2.29-1.55 3.3-1.23 3.3-1.23.65 1.65.24 2.87.12 3.17.76.84 1.23 1.91 1.23 3.22 0 4.61-2.81 5.62-5.49 5.92.43.37.82 1.1.82 2.22v3.31c0 .32.22.69.83.58C20.56 21.8 24 17.3 24 12 24 5.37 18.63 0 12 0z" />
                            </svg>

                        </div>

                        <h3>{profile.title}</h3>

                        <span className="contact-username">
                            @{profile.username}
                        </span>

                        <p>{profile.description}</p>

                        <span className="contact-link">
                            Ver perfil &#8599;
                        </span>

                    </a>

                ))}

            </div>

            <div className="contact-availability">

                <div className="availability-status">

                    <span className="availability-dot"></span>

                    Abierto a oportunidades profesionales

                </div>

                <p>
                    Interesado en participar en proyectos
                    que permitan aplicar mis conocimientos,
                    adquirir experiencia y continuar creciendo
                    como desarrollador de software.
                </p>

                <div className="contact-areas">

                    <span>Desarrollo web</span>
                    <span>Backend</span>
                    <span>Aplicaciones m&oacute;viles</span>
                    <span>Bases de datos</span>
                    <span>API REST</span>

                </div>

            </div>

        </section>
    )
}

export default Contact

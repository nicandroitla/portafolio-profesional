
import './About.css'

function About() {
    const highlights = [
        {
            icon: '01',
            title: 'Formaci\u00f3n acad\u00e9mica',
            description:
                'Tecn\u00f3logo en Desarrollo de Software en el Instituto Tecnol\u00f3gico de las Am\u00e9ricas (ITLA). Actualmente en curso.'
        },
        {
            icon: '02',
            title: 'Desarrollo de software',
            description:
                'Desarrollo de aplicaciones web, m\u00f3viles y servicios backend utilizando diferentes tecnolog\u00edas.'
        },
        {
            icon: '03',
            title: 'Datos e integraci\u00f3n',
            description:
                'Conocimientos en SQL Server, bases de datos relacionales, Data Warehouse y procesos ETL.'
        },
        {
            icon: '04',
            title: 'Objetivo profesional',
            description:
                'Adquirir experiencia profesional, fortalecer mis habilidades y contribuir al desarrollo de soluciones tecnol\u00f3gicas.'
        }
    ]

    return (
        <section id="sobre-mi" className="section about-section">

            <div className="about-heading">

                <span className="section-label">
                    CON&Oacute;CEME
                </span>

                <h2>Sobre m&iacute;</h2>

                <p>
                    Conoce mi perfil, formaci&oacute;n y objetivos
                    como desarrollador de software.
                </p>

            </div>

            <div className="about-introduction">

                <span className="about-tag">
                    SOFTWARE DEVELOPER
                </span>

                <h3>
                    Transformando ideas en
                    <span> soluciones tecnol&oacute;gicas.</span>
                </h3>

                <p>
                    Soy estudiante de Desarrollo de Software,
                    apasionado por la tecnolog&iacute;a,
                    la programaci&oacute;n y la creaci&oacute;n
                    de aplicaciones funcionales.
                </p>

                <p>
                    Durante mi formaci&oacute;n acad&eacute;mica
                    he desarrollado proyectos relacionados con
                    aplicaciones web, desarrollo m&oacute;vil,
                    servicios backend, bases de datos
                    e integraci&oacute;n de sistemas.
                </p>

                <p>
                    Me interesa el aprendizaje continuo,
                    la resoluci&oacute;n de problemas y la
                    aplicaci&oacute;n de buenas pr&aacute;cticas
                    en el desarrollo de software.
                </p>

            </div>

            <div className="about-grid">

                {highlights.map((item) => (

                    <article
                        key={item.title}
                        className="about-card"
                    >

                        <div className="about-card-icon">
                            {item.icon}
                        </div>

                        <h3>{item.title}</h3>

                        <p>{item.description}</p>

                    </article>

                ))}

            </div>

            <div className="about-languages">

                <h3>Idiomas</h3>

                <div className="language-grid">

                    <div className="language-card">

                        <div>
                            <h4>Espa&ntilde;ol</h4>
                            <p>Lengua materna</p>
                        </div>

                        <span className="language-level">
                            Nativo
                        </span>

                    </div>

                    <div className="language-card">

                        <div>
                            <h4>Ingl&eacute;s</h4>
                            <p>Competencia intermedia</p>
                        </div>

                        <span className="language-level">
                            B1
                        </span>

                    </div>

                </div>

            </div>

        </section>
    )
}

export default About

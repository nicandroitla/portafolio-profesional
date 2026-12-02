
import './Footer.css'

const currentYear = new Date().getFullYear()

function Footer() {

    const navigation = [
        { label: 'Inicio', href: '#inicio' },
        { label: 'Sobre m\u00ed', href: '#sobre-mi' },
        { label: 'Habilidades', href: '#habilidades' },
        { label: 'Proyectos', href: '#proyectos' },
        { label: 'Certificaciones', href: '#certificaciones' },
        { label: 'CV', href: '#cv' },
        { label: 'Contacto', href: '#contacto' }
    ]

    return (
        <footer className="portfolio-footer">

            <div className="footer-grid">

                <div className="footer-brand">

                    <a href="#inicio" className="footer-logo">
                        Nicandro<span>.dev</span>
                    </a>

                    <h3>Desarrollador de Software Junior</h3>

                    <p>
                        Construyendo soluciones tecnol&oacute;gicas,
                        fortaleciendo mis conocimientos y aprendiendo
                        continuamente.
                    </p>

                    <div className="footer-status">
                        <span className="footer-status-dot"></span>
                        Abierto a oportunidades profesionales
                    </div>

                </div>

                <div className="footer-navigation">

                    <h3>Navegaci&oacute;n</h3>

                    <nav aria-label="Navegacion del pie de pagina">

                        {navigation.map((item) => (

                            <a
                                key={item.href}
                                href={item.href}
                            >
                                {item.label}
                            </a>

                        ))}

                    </nav>

                </div>

                <div className="footer-social">

                    <h3>Perfiles profesionales</h3>

                    <a
                        href="https://github.com/nicandroItla"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        GitHub principal &#8599;
                    </a>

                    <a
                        href="https://github.com/nicandrodls-boop"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        GitHub secundario &#8599;
                    </a>

                    <a href="#proyectos">
                        Explorar proyectos &#8594;
                    </a>

                    <a href="#certificaciones">
                        Ver certificaciones &#8594;
                    </a>

                    <a href="#cv">
                        Mi curr&iacute;culum &#8594;
                    </a>

                </div>

            </div>

            <div className="footer-bottom">

                <p>
                    &copy; {currentYear} Nicandro De Los Santos.
                    Todos los derechos reservados.
                </p>

                <a
                    href="#inicio"
                    className="footer-back-top"
                >
                    Volver arriba &#8593;
                </a>

            </div>

            <div className="footer-credit">

                <p>
                    Dise&ntilde;ado y desarrollado con
                    <span> React + Vite</span>
                </p>

            </div>

        </footer>
    )
}

export default Footer

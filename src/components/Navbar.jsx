
import { useState, useEffect } from 'react'
import './Navbar.css'

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    const navigation = [
        { label: 'Inicio', href: '#inicio' },
        { label: 'Sobre m\u00ed', href: '#sobre-mi' },
        { label: 'Habilidades', href: '#habilidades' },
        { label: 'Proyectos', href: '#proyectos' },
        { label: 'Certificaciones', href: '#certificaciones' },
        { label: 'CV', href: '#cv' },
        { label: 'Contacto', href: '#contacto' }
    ]

    const closeMenu = () => {
        setMenuOpen(false)
    }

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === 'Escape') {
                setMenuOpen(false)
            }
        }

        const handleResize = () => {
            if (window.innerWidth > 850) {
                setMenuOpen(false)
            }
        }

        window.addEventListener('keydown', handleKeyDown)
        window.addEventListener('resize', handleResize)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
            window.removeEventListener('resize', handleResize)
        }
    }, [])

    return (
        <header className="main-navbar">

            <div className="navbar-container">

                <a
                    href="#inicio"
                    className="navbar-brand"
                    onClick={closeMenu}
                >
                    Nicandro<span>.dev</span>
                </a>

                <button
                    type="button"
                    className={`navbar-toggle ${menuOpen ? 'is-open' : ''}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label={menuOpen ? 'Cerrar menu' : 'Abrir menu'}
                    aria-expanded={menuOpen}
                    aria-controls="main-navigation"
                >

                    <span></span>
                    <span></span>
                    <span></span>

                </button>

                <nav
                    id="main-navigation"
                    className={`navbar-links ${menuOpen ? 'is-open' : ''}`}
                    aria-label="Navegacion principal"
                >

                    {navigation.map((item) => (

                        <a
                            key={item.href}
                            href={item.href}
                            onClick={closeMenu}
                        >
                            {item.label}
                        </a>

                    ))}

                </nav>

            </div>

        </header>
    )
}

export default Navbar

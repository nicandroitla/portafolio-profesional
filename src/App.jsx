
import './App.css'
import './animations.css'

import Projects from './components/Projects'
import Certifications from './components/Certifications'
import Resume from './components/Resume'
import Contact from './components/Contact'
import About from './components/About'
import Skills from './components/Skills'
import Footer from './components/Footer'
import Navbar from './components/Navbar'

import useScrollReveal from './hooks/useScrollReveal'

function App() {

    useScrollReveal()

    return (
        <div className="portfolio">

            <Navbar />

            <main>

                <section id="inicio" className="hero">

                    <div className="hero-content">

                        <div className="status">
                            <span className="status-dot"></span>
                            Abierto a oportunidades profesionales
                        </div>

                        <p className="intro">Hola, soy</p>

                        <h1>
                            Nicandro
                            <br />
                            <span>De Los Santos</span>
                        </h1>

                        <h2>
                            Desarrollador de Software Junior
                        </h2>

                        <p className="description">
                            Estudiante de Desarrollo de Software en el
                            ITLA, enfocado en la creaci&oacute;n de
                            aplicaciones web, m&oacute;viles y soluciones
                            backend, con conocimientos en bases de
                            datos e integraci&oacute;n de sistemas.
                        </p>

                        <div className="hero-buttons">

                            <a
                                href="#proyectos"
                                className="btn-primary"
                            >
                                Ver mis proyectos
                            </a>

                            <a
                                href="https://github.com/nicandroItla"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="btn-secondary"
                            >
                                GitHub
                            </a>

                        </div>

                    </div>

                    <div className="hero-visual">

                        <div className="code-card">

                            <div className="code-header">
                                <span></span>
                                <span></span>
                                <span></span>
                                <small>developer.js</small>
                            </div>

                            <pre>
                                <code>{`const developer = {
  name: "Nicandro",
  role: "Software Developer",
  skills: [
    "C#",
    ".NET",
    "React",
    "Flutter",
    "SQL Server"
  ],
  learning: true
};`}</code>
                            </pre>

                        </div>

                    </div>

                </section>

                <div className="reveal">
                    <About />
                </div>

                <div className="reveal">
                    <Skills />
                </div>

                <div className="reveal">
                    <Projects />
                </div>

                <div className="reveal">
                    <Certifications />
                </div>

                <div className="reveal">
                    <Resume />
                </div>

                <div className="reveal">
                    <Contact />
                </div>

            </main>

            <Footer />

        </div>
    )
}

export default App

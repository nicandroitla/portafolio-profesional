
import { useState } from 'react'
import { projects } from '../data/projects'
import ProjectDetails from './ProjectDetails'
import './Projects.css'

const categories = [
    'Todos',
    'Desarrollo web',
    'Desarrollo m\u00f3vil',
    'Bases de datos',
    'Backend y l\u00f3gica'
]

const categoryStyles = {
    'Desarrollo web': 'web',
    'Desarrollo m\u00f3vil': 'mobile',
    'Bases de datos': 'database',
    'Backend y l\u00f3gica': 'backend'
}

function ProjectIcon({ type }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {type === 'web' ? (
                <>
                    <rect x="2" y="3" width="20" height="18" rx="3" />
                    <path d="M2 8h20" />
                    <path d="m9 12-3 3 3 3" />
                    <path d="m15 12 3 3-3 3" />
                </>
            ) : type === 'mobile' ? (
                <>
                    <rect x="6" y="2" width="12" height="20" rx="3" />
                    <path d="M10 5h4" />
                    <path d="M11 18h2" />
                </>
            ) : type === 'database' ? (
                <>
                    <ellipse cx="12" cy="5" rx="9" ry="3" />
                    <path d="M3 5v14c0 4 18 4 18 0V5" />
                    <path d="M3 12c0 4 18 4 18 0" />
                </>
            ) : (
                <>
                    <rect x="2" y="3" width="20" height="18" rx="3" />
                    <path d="m6 9 4 4-4 4" />
                    <path d="M13 17h5" />
                </>
            )}
        </svg>
    )
}

function Projects() {
    const [category, setCategory] = useState('Todos')
    const [showAll, setShowAll] = useState(false)
    const [selectedProject, setSelectedProject] = useState(null)

    const filteredProjects = projects.filter(project =>
        category === 'Todos' || project.category === category
    )

    const visibleProjects =
        category === 'Todos' && !showAll
            ? filteredProjects.filter(project => project.featured)
            : filteredProjects

    return (
        <section id="proyectos" className="section projects-section">

            <div className="projects-heading">

                <span className="section-label">
                    MI PORTAFOLIO
                </span>

                <h2>Mis proyectos</h2>

                <p>
                    Explora los proyectos que he desarrollado durante
                    mi formaci&oacute;n en Desarrollo de Software.
                </p>

            </div>

            <div className="project-filters">

                {categories.map(item => (
                    <button
                        key={item}
                        type="button"
                        className={`filter-button ${category === item ? 'active' : ''}`}
                        aria-pressed={category === item}
                        onClick={() => {
                            setCategory(item)
                            setShowAll(false)
                        }}
                    >
                        {item}
                    </button>
                ))}

            </div>

            <div className="projects-grid">

                {visibleProjects.map(project => (

                    <article className="project-card" key={project.id}>

                        <div className="project-image">

                            {project.image ? (
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    loading="lazy"
                                />
                            ) : (
                                <div
                                    className={`project-cover cover-${categoryStyles[project.category] || 'backend'}`}
                                >
                                    <div className="cover-grid"></div>

                                    <div className="cover-glow"></div>

                                    <div className="cover-content">

                                        <div className="cover-icon">
                                            <ProjectIcon
                                                type={categoryStyles[project.category]}
                                            />
                                        </div>

                                        <span className="cover-category">
                                            {project.category}
                                        </span>

                                        <div className="cover-technologies">

                                            {project.technologies
                                                .slice(0, 3)
                                                .map(technology => (
                                                    <span key={technology}>
                                                        {technology}
                                                    </span>
                                                ))}

                                        </div>

                                    </div>

                                </div>
                            )}

                            {project.featured && (
                                <span className="featured-badge">
                                    Destacado
                                </span>
                            )}

                        </div>

                        <div className="project-content">

                            <span className="project-category">
                                {project.category}
                            </span>

                            <h3>{project.title}</h3>

                            <p>{project.description}</p>

                            <div className="project-technologies">

                                {project.technologies.map(technology => (
                                    <span key={technology}>
                                        {technology}
                                    </span>
                                ))}

                            </div>

                            <div
                                className="project-actions"
                                style={{
                                    display: 'flex',
                                    alignItems: 'center',
                                    flexWrap: 'wrap',
                                    gap: '12px'
                                }}
                            >

                                <button
                                    type="button"
                                    className="project-details-button"
                                    onClick={() => setSelectedProject(project)}
                                >
                                    Ver detalles
                                </button>

                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-link"
                                    >
                                        GitHub
                                    </a>
                                )}

                            </div>

                        </div>

                    </article>

                ))}

            </div>

            {category === 'Todos' && (
                <div className="show-projects">

                    <button
                        type="button"
                        className="btn-primary"
                        onClick={() => setShowAll(!showAll)}
                    >
                        {showAll
                            ? 'Mostrar destacados'
                            : `Ver todos los proyectos (${projects.length})`}
                    </button>

                </div>
            )}

            <ProjectDetails
                project={selectedProject}
                onClose={() => setSelectedProject(null)}
            />

        </section>
    )
}

export default Projects

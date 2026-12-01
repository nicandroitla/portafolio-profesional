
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
                        className={`filter-button ${category === item ? 'active' : ''
                            }`}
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
                                <div className="project-placeholder">
                                    <span>{'</>'}</span>
                                    <small>{project.category}</small>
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

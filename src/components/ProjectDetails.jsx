
import { useEffect, useRef } from 'react'
import './ProjectDetails.css'

function ProjectDetails({ project, onClose }) {
    const dialogRef = useRef(null)

    useEffect(() => {
        if (!project) return

        const dialog = dialogRef.current
        const previousOverflow = document.body.style.overflow

        dialog.showModal()
        document.body.style.overflow = 'hidden'

        return () => {
            dialog.close()
            document.body.style.overflow = previousOverflow
        }
    }, [project])

    if (!project) return null

    return (
        <dialog
            ref={dialogRef}
            className="project-modal"
            aria-labelledby="project-modal-title"
            onCancel={event => {
                event.preventDefault()
                onClose()
            }}
            onClick={event => {
                if (event.target === event.currentTarget) {
                    onClose()
                }
            }}
        >
            <div className="project-modal-content">

                <div className="modal-header">

                    <span className="modal-category">
                        {project.category}
                    </span>

                    <button
                        type="button"
                        className="modal-close"
                        onClick={onClose}
                        aria-label="Cerrar detalles"
                    >
                        &times;
                    </button>

                </div>

                <h2 id="project-modal-title">
                    {project.title}
                </h2>

                {project.featured && (
                    <span className="modal-featured">
                        Proyecto destacado
                    </span>
                )}

                <div className="modal-image">

                    {project.image ? (
                        <img
                            src={project.image}
                            alt={project.title}
                        />
                    ) : (
                        <div className="modal-placeholder">
                            <span>{'</>'}</span>
                            <small>{project.category}</small>
                        </div>
                    )}

                </div>

                <div className="modal-section">

                    <h3>Descripci&oacute;n del proyecto</h3>

                    <p>
                        {project.details || project.description}
                    </p>

                </div>

                {project.features?.length > 0 && (
                    <div className="modal-section">

                        <h3>Funcionalidades principales</h3>

                        <ul className="modal-features">

                            {project.features.map(feature => (
                                <li key={feature}>{feature}</li>
                            ))}

                        </ul>

                    </div>
                )}

                <div className="modal-section">

                    <h3>Tecnolog&iacute;as utilizadas</h3>

                    <div className="modal-technologies">

                        {project.technologies.map(technology => (
                            <span key={technology}>
                                {technology}
                            </span>
                        ))}

                    </div>

                </div>

                {project.gallery?.length > 0 && (
                    <div className="modal-section">

                        <h3>Galer&iacute;a del proyecto</h3>

                        <div className="modal-gallery">

                            {project.gallery.map((image, index) => (
                                <img
                                    key={image}
                                    src={image}
                                    alt={`${project.title} - ${index + 1}`}
                                    loading="lazy"
                                />
                            ))}

                        </div>

                    </div>
                )}

                <div className="modal-actions">

                    {project.github && (
                        <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary"
                        >
                            Ver repositorio en GitHub
                        </a>
                    )}

                    <button
                        type="button"
                        className="modal-close-button"
                        onClick={onClose}
                    >
                        Cerrar detalles
                    </button>

                </div>

            </div>
        </dialog>
    )
}

export default ProjectDetails

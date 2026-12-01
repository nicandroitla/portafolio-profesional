
import './Skills.css'

function Skills() {
    const categories = [
        {
            icon: '</>',
            title: 'Frontend',
            description:
                'Desarrollo de interfaces web modernas y adaptables.',
            technologies: [
                'HTML5',
                'CSS3',
                'JavaScript',
                'React',
                'Bootstrap'
            ]
        },
        {
            icon: '{ }',
            title: 'Backend',
            description:
                'Desarrollo de servicios, API y l\u00f3gica de negocio.',
            technologies: [
                'C#',
                '.NET',
                'ASP.NET Core',
                'API REST',
                'Entity Framework Core',
                'Razor Pages'
            ]
        },
        {
            icon: '[ ]',
            title: 'Desarrollo m\u00f3vil',
            description:
                'Creaci\u00f3n de aplicaciones m\u00f3viles nativas y multiplataforma.',
            technologies: [
                'Flutter',
                'Dart',
                'Java',
                'Kotlin',
                'Android Studio'
            ]
        },
        {
            icon: 'DB',
            title: 'Bases de datos',
            description:
                'Dise\u00f1o, almacenamiento y consulta de datos.',
            technologies: [
                'SQL',
                'SQL Server',
                'SQLite',
                'Data Warehouse'
            ]
        },
        {
            icon: 'ETL',
            title: 'Datos e integraci\u00f3n',
            description:
                'Extracci\u00f3n, transformaci\u00f3n e integraci\u00f3n de datos.',
            technologies: [
                'Python',
                'ETL',
                'SSIS',
                'Modelado dimensional'
            ]
        },
        {
            icon: '>_',
            title: 'Herramientas de desarrollo',
            description:
                'Herramientas para programaci\u00f3n y control de versiones.',
            technologies: [
                'Git',
                'GitHub',
                'Visual Studio 2022',
                'Vite',
                'SSMS',
                'PowerShell'
            ]
        }
    ]

    return (
        <section
            id="habilidades"
            className="section skills-section"
        >

            <div className="skills-heading">

                <span className="section-label">
                    STACK TECNOL&Oacute;GICO
                </span>

                <h2>Habilidades t&eacute;cnicas</h2>

                <p>
                    Tecnolog&iacute;as y herramientas utilizadas
                    durante mi formaci&oacute;n acad&eacute;mica
                    y desarrollo de proyectos de software.
                </p>

            </div>

            <div className="skills-grid">

                {categories.map((category) => (

                    <article
                        key={category.title}
                        className="skill-card"
                    >

                        <div className="skill-card-icon">
                            {category.icon}
                        </div>

                        <h3>{category.title}</h3>

                        <p>{category.description}</p>

                        <div className="skill-technologies">

                            {category.technologies.map((technology) => (

                                <span
                                    key={technology}
                                    className="technology-tag"
                                >
                                    {technology}
                                </span>

                            ))}

                        </div>

                    </article>

                ))}

            </div>

            <div className="skills-learning">

                <span className="learning-dot"></span>

                <div>

                    <h3>Aprendizaje continuo</h3>

                    <p>
                        Actualmente contin&uacute;o fortaleciendo
                        mis conocimientos en arquitectura de software,
                        desarrollo de aplicaciones y buenas
                        pr&aacute;cticas de programaci&oacute;n.
                    </p>

                </div>

            </div>

        </section>
    )
}

export default Skills

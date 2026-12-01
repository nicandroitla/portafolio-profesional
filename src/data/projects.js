
export const projects = [
    {
        id: 1,
        title: "Sistema Inteligente de Inventarios y Demanda",
        category: "Desarrollo web",
        description:
            "Sistema de gesti\u00f3n de inventarios con dashboard, an\u00e1lisis de demanda y alertas inteligentes.",
        details:
            "Sistema desarrollado como proyecto final de Desarrollo de Software en el ITLA. Su objetivo es optimizar la gesti\u00f3n de inventarios, facilitar el seguimiento de productos y apoyar la toma de decisiones mediante indicadores y alertas.",
        features: [
            "Dashboard con indicadores de inventario",
            "Gesti\u00f3n de productos y existencias",
            "An\u00e1lisis de demanda",
            "Alertas inteligentes de inventario",
            "API REST con ASP.NET Core",
            "Persistencia de datos con Entity Framework Core",
            "Integraci\u00f3n con SQL Server"
        ],
        technologies: [
            "C#", "ASP.NET Core", "EF Core",
            "SQL Server", "Razor Pages", "Bootstrap"
        ],
        image: null,
        gallery: [],
        github: "https://github.com/nicandroItla/sistema-inteligente-inventarios-demanda",
        featured: true
    },
    {
        id: 2,
        title: "Toolbox",
        category: "Desarrollo m\u00f3vil",
        description:
            "Aplicaci\u00f3n m\u00f3vil multifuncional que integra diferentes servicios mediante API REST.",
        details:
            "Aplicaci\u00f3n desarrollada con Flutter que centraliza diferentes herramientas de consulta. Implementa consumo de servicios externos, procesamiento de respuestas JSON y navegaci\u00f3n entre m\u00faltiples pantallas.",
        features: [
            "Predicci\u00f3n de g\u00e9nero mediante nombres",
            "Estimaci\u00f3n de edad",
            "Consulta de universidades por pa\u00eds",
            "Informaci\u00f3n meteorol\u00f3gica",
            "Consulta de informaci\u00f3n de Pok\u00e9mon",
            "Consumo de API REST",
            "Organizaci\u00f3n mediante modelos y servicios"
        ],
        technologies: ["Flutter", "Dart", "API REST", "JSON"],
        image: null,
        gallery: [],
        github: null,
        featured: true
    },
    {
        id: 3,
        title: "Data Warehouse de Compras",
        category: "Bases de datos",
        description:
            "Almac\u00e9n de datos para el an\u00e1lisis de transacciones mediante modelos dimensionales y procesos ETL.",
        details:
            "Proyecto de inteligencia de negocios orientado a la extracci\u00f3n, transformaci\u00f3n y carga de datos transaccionales. Incluye tablas de staging, dimensiones y una tabla de hechos para facilitar el an\u00e1lisis de compras.",
        features: [
            "Dise\u00f1o de modelo dimensional",
            "Importaci\u00f3n de archivos CSV",
            "Procesos ETL mediante Python",
            "Limpieza y transformaci\u00f3n de datos",
            "Creaci\u00f3n de dimensiones",
            "Carga de tablas de hechos",
            "Integraci\u00f3n con SQL Server"
        ],
        technologies: [
            "SQL Server", "Python", "ETL",
            "Pandas", "SQLAlchemy", "ODBC"
        ],
        image: null,
        gallery: [],
        github: null,
        featured: true
    },
    {
        id: 4,
        title: "Registro de Eventos 911",
        category: "Desarrollo m\u00f3vil",
        description:
            "Aplicaci\u00f3n para registrar eventos con fotograf\u00edas, prioridades y almacenamiento local.",
        details:
            "Aplicaci\u00f3n m\u00f3vil acad\u00e9mica orientada al registro y consulta de eventos. Permite almacenar informaci\u00f3n de manera local y visualizar los detalles de cada registro.",
        features: [
            "Registro de eventos",
            "Fecha, t\u00edtulo y descripci\u00f3n",
            "Captura y selecci\u00f3n de fotograf\u00edas",
            "Clasificaci\u00f3n por prioridad",
            "Contador de eventos",
            "Eliminaci\u00f3n con confirmaci\u00f3n",
            "Almacenamiento local con SQLite"
        ],
        technologies: [
            "Flutter", "Dart", "SQLite",
            "Image Picker", "Path Provider"
        ],
        image: null,
        gallery: [],
        github: null,
        featured: true
    },
    {
        id: 5,
        title: "Mapa Personas",
        category: "Desarrollo m\u00f3vil",
        description:
            "Aplicaci\u00f3n de geolocalizaci\u00f3n con coordenadas y mapas interactivos.",
        details:
            "Aplicaci\u00f3n que permite registrar nombres y coordenadas geogr\u00e1ficas para representar ubicaciones mediante marcadores en mapas. Utiliza geocodificaci\u00f3n inversa para identificar ciudades y pa\u00edses.",
        features: [
            "Registro de nombres y apellidos",
            "Introducci\u00f3n de latitud y longitud",
            "Mapas interactivos",
            "Marcadores geogr\u00e1ficos",
            "Geocodificaci\u00f3n inversa",
            "Visualizaci\u00f3n de ciudad y pa\u00eds"
        ],
        technologies: [
            "Flutter", "Dart", "OpenStreetMap",
            "Flutter Map", "Geocoding"
        ],
        image: null,
        gallery: [],
        github: null,
        featured: true
    },
    {
        id: 6,
        title: "Aplicaci\u00f3n Web Multifuncional",
        category: "Desarrollo web",
        description:
            "Aplicaci\u00f3n web con herramientas de c\u00e1lculo y conversi\u00f3n num\u00e9rica.",
        details:
            "Proyecto desarrollado con React para aplicar conocimientos de componentes, navegaci\u00f3n, manejo de estados y l\u00f3gica de programaci\u00f3n en una interfaz web.",
        features: [
            "P\u00e1gina de presentaci\u00f3n",
            "Calculadora de sumas",
            "Conversi\u00f3n de n\u00fameros a letras",
            "Tablas de multiplicar",
            "Componentes reutilizables",
            "Control de versiones con Git"
        ],
        technologies: [
            "React", "JavaScript", "HTML",
            "CSS", "Git", "GitHub"
        ],
        image: null,
        gallery: [],
        github: "https://github.com/nicandrodls-boop/tarea-react",
        featured: true
    },
    {
        id: 7,
        title: "Cielo Observador RD",
        category: "Desarrollo m\u00f3vil",
        description:
            "Aplicaci\u00f3n para registrar observaciones del cielo con fotograf\u00edas y ubicaci\u00f3n.",
        details:
            "Aplicaci\u00f3n orientada al registro de observaciones del cielo, integrando almacenamiento local, informaci\u00f3n geogr\u00e1fica y recursos multimedia.",
        features: [
            "Registro de observaciones",
            "Fecha y hora",
            "Categor\u00edas de observaci\u00f3n",
            "Condiciones del cielo",
            "Captura de fotograf\u00edas",
            "Ubicaci\u00f3n mediante GPS",
            "Visualizaci\u00f3n en mapas",
            "Base de datos local"
        ],
        technologies: [
            "Flutter", "Dart", "SQLite",
            "GPS", "Geolocator", "OpenStreetMap"
        ],
        image: null,
        gallery: [],
        github: null,
        featured: false
    },
    {
        id: 8,
        title: "Stranger Things App",
        category: "Desarrollo m\u00f3vil",
        description:
            "Aplicaci\u00f3n multimedia con personajes, im\u00e1genes y reproducci\u00f3n de videos.",
        details:
            "Proyecto acad\u00e9mico desarrollado con Flutter para implementar interfaces multimedia, navegaci\u00f3n entre pantallas y reproducci\u00f3n de recursos audiovisuales locales.",
        features: [
            "Pantalla de portada",
            "Informaci\u00f3n de personajes",
            "Carrusel de im\u00e1genes",
            "Reproducci\u00f3n de videos",
            "Navegaci\u00f3n entre secciones",
            "Administraci\u00f3n de recursos multimedia"
        ],
        technologies: [
            "Flutter", "Dart",
            "Video Player", "Carousel Slider"
        ],
        image: null,
        gallery: [],
        github: null,
        featured: false
    },
    {
        id: 9,
        title: "Data Warehouse de Ventas",
        category: "Bases de datos",
        description:
            "Modelo estrella para el an\u00e1lisis de ventas y dimensiones comerciales.",
        details:
            "Proyecto acad\u00e9mico enfocado en el dise\u00f1o de un almac\u00e9n de datos utilizando un modelo estrella para organizar informaci\u00f3n relacionada con operaciones de ventas.",
        features: [
            "Dise\u00f1o de modelo estrella",
            "Dimensi\u00f3n de productos",
            "Dimensi\u00f3n de clientes",
            "Dimensi\u00f3n de tiempo",
            "Dimensi\u00f3n de vendedores",
            "Dimensi\u00f3n de ubicaci\u00f3n",
            "Tabla de hechos de ventas"
        ],
        technologies: [
            "SQL Server", "SQL",
            "Data Warehouse", "Modelado dimensional"
        ],
        image: null,
        gallery: [],
        github: null,
        featured: false
    },
    {
        id: 10,
        title: "Integraci\u00f3n de Datos con SSIS",
        category: "Bases de datos",
        description:
            "Proyecto acad\u00e9mico de integraci\u00f3n y transformaci\u00f3n de datos.",
        details:
            "Pr\u00e1ctica de integraci\u00f3n de datos mediante SQL Server Integration Services, orientada a la configuraci\u00f3n de conexiones y al desarrollo de procesos de extracci\u00f3n, transformaci\u00f3n y carga.",
        features: [
            "Configuraci\u00f3n de proyectos SSIS",
            "Administradores de conexiones",
            "Lectura de archivos CSV",
            "Configuraci\u00f3n de flujos de datos",
            "Mapeo de columnas",
            "Pr\u00e1cticas de integraci\u00f3n ETL"
        ],
        technologies: [
            "SSIS", "SQL Server",
            "Visual Studio 2022", "C#", "ETL"
        ],
        image: null,
        gallery: [],
        github: null,
        featured: false
    },
    {
        id: 11,
        title: "Aplicaci\u00f3n Android de Tres Vistas",
        category: "Desarrollo m\u00f3vil",
        description:
            "Aplicaci\u00f3n Android con herramientas matem\u00e1ticas y m\u00faltiples pantallas.",
        details:
            "Proyecto desarrollado en Android Studio utilizando Java y XML para implementar interfaces nativas, navegaci\u00f3n entre actividades y operaciones matem\u00e1ticas.",
        features: [
            "Pantalla de presentaci\u00f3n",
            "Tablas de multiplicar",
            "Resoluci\u00f3n de ecuaciones cuadr\u00e1ticas",
            "Navegaci\u00f3n entre actividades",
            "Generaci\u00f3n de APK",
            "Pruebas en dispositivo Android"
        ],
        technologies: ["Java", "Android Studio", "XML"],
        image: null,
        gallery: [],
        github: null,
        featured: false
    },
    {
        id: 12,
        title: "Aplicaci\u00f3n de Calificaciones",
        category: "Desarrollo m\u00f3vil",
        description:
            "Aplicaci\u00f3n Android para convertir calificaciones num\u00e9ricas en letras.",
        details:
            "Proyecto desarrollado con Kotlin para aplicar conocimientos de interfaces Android, captura de datos y estructuras condicionales.",
        features: [
            "Entrada de calificaciones num\u00e9ricas",
            "Conversi\u00f3n a calificaciones por letras",
            "L\u00f3gica mediante estructuras condicionales",
            "Interfaz Android nativa"
        ],
        technologies: ["Kotlin", "Android Studio", "XML"],
        image: null,
        gallery: [],
        github: null,
        featured: false
    },
    {
        id: 13,
        title: "Estructuras Din\u00e1micas: Pilas",
        category: "Backend y l\u00f3gica",
        description:
            "Pr\u00e1ctica de programaci\u00f3n con estructuras de datos din\u00e1micas.",
        details:
            "Proyecto acad\u00e9mico orientado al aprendizaje de estructuras de datos tipo pila y sus operaciones fundamentales mediante el lenguaje C#.",
        features: [
            "Estructuras de datos tipo pila",
            "Principio LIFO",
            "Operaciones de inserci\u00f3n",
            "Operaciones de extracci\u00f3n",
            "L\u00f3gica de programaci\u00f3n"
        ],
        technologies: ["C#", ".NET", "Estructuras de datos"],
        image: null,
        gallery: [],
        github: null,
        featured: false
    }
];

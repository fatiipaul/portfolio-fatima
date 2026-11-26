import Image from 'next/image';
import { ArrowDown, ArrowUpRight, Award, BookOpen, Brain, Code2, HandHeart, HeartHandshake, Home as HomeIcon, Leaf, Mail, MapPin, Microscope, Sparkles, Gift, FileCode2, FileArchive, NotebookTabs } from 'lucide-react';
import ContactForm from '@/components/ContactForm';

type Resource = { label: string; href: string; icon?: 'code' | 'zip' | 'book' };
type Project = {
  n: string; title: string; category: string; desc: string; problem: string; approach: string; tools: string[]; resources: Resource[]; external?: string;
};

const projects: Project[] = [
  {
    n: '01', title: 'XYLA', category: 'Educación · Matemáticas · CIMAT 2026',
    desc: 'Proyecto presentado en la feria CIMAT 2026, en el que obtuvo el reconocimiento de la categoría de Matemáticas.',
    problem: 'Acercar contenidos matemáticos mediante una propuesta digital y facilitar una experiencia de aprendizaje.',
    approach: 'Desarrollo de una propuesta web educativa. El enlace permite consultar el proyecto publicado.',
    tools: ['Proyecto web', 'Matemáticas'], resources: [], external: 'https://xylaproyect.netlify.app/'
  },
  {
    n: '02', title: 'INGENIA', category: 'Innovación · Gestión · Proyecto personal',
    desc: 'Iniciativa concebida para apoyar a albañiles, arquitectos e ingenieros en la organización de inventarios y contrataciones.',
    problem: 'Facilitar la organización de materiales, inventario y procesos de contratación en actividades del sector construcción.',
    approach: 'Diseño de una idea de solución digital enfocada en las necesidades de profesionales y trabajadores de construcción.',
    tools: ['Gestión de inventario', 'Organización de contrataciones'], resources: []
  },
  {
    n: '03', title: 'Regresión lineal', category: 'Python · Semana 3',
    desc: 'Ejercicio de aprendizaje supervisado que estudia la relación entre horas de estudio y puntaje, entrena un modelo y genera una predicción visual.',
    problem: 'Explorar si las horas de estudio permiten estimar un puntaje a partir de los datos disponibles.',
    approach: 'Se utiliza LinearRegression de scikit-learn; se calculan R² y MSE, se valida el rango de entrada y se grafica la recta junto con la predicción.',
    tools: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn'],
    resources: [{ label: 'Abrir código Python', href: '/evidencias/regresion-lineal.py', icon: 'code' }, { label: 'Ver documentación y resultados', href: '/evidencias/README-regresion-lineal.md', icon: 'book' }]
  },
  {
    n: '04', title: 'Laberinto SIVARLAND', category: 'Python · Semana 4',
    desc: 'Juego desarrollado con Pygame que genera laberintos y busca rutas para resolverlos. El código compartido utiliza DFS y BFS.',
    problem: 'Construir un laberinto jugable y encontrar un recorrido desde el inicio hasta el destino.',
    approach: 'La generación del laberinto utiliza búsqueda en profundidad (DFS) y la búsqueda de ruta utiliza búsqueda en anchura (BFS).',
    tools: ['Python', 'Pygame', 'DFS', 'BFS'],
    resources: [{ label: 'Abrir código del laberinto', href: '/evidencias/laberinto-sivarland.py', icon: 'code' }, { label: 'Ver documentación técnica', href: '/evidencias/README-laberinto-sivarland.md', icon: 'book' }]
  },
  {
    n: '05', title: 'AI Challenge: K-Means y KNN', category: 'Python · Machine Learning',
    desc: 'Experimento con datos sintéticos de estudiantes para agrupar perfiles y clasificar la condición de aprobación.',
    problem: 'Explorar patrones entre horas de estudio, asistencia, tareas y resultados académicos simulados.',
    approach: 'K-Means agrupa los registros con tres y cuatro clústeres. KNN clasifica aprobación y compara exactitud con datos normalizados y sin normalizar.',
    tools: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib', 'K-Means', 'KNN'],
    resources: [{ label: 'Abrir código Python', href: '/evidencias/ai-challenge-kmeans-knn.py', icon: 'code' }, { label: 'Ver documentación y resultados', href: '/evidencias/README-ai-challenge.md', icon: 'book' }]
  },
  {
    n: '06', title: 'Hotspots Comerciales UNO', category: 'Datos geográficos · La Libertad',
    desc: 'Prototipo académico para explorar la distribución espacial de estaciones de servicio UNO en La Libertad mediante datos de OpenStreetMap y técnicas de análisis.',
    problem: 'Visualizar la distribución geográfica de puntos de interés y explorar agrupaciones y ubicaciones cercanas.',
    approach: 'El proyecto incluye una aplicación Streamlit, análisis en Python, consulta a Overpass, mapas con Folium y uso de K-Means y KNN.',
    tools: ['Python', 'Streamlit', 'OpenStreetMap', 'Overpass', 'Folium', 'K-Means', 'KNN'],
    resources: [
      { label: 'Abrir proyecto completo (ZIP)', href: '/evidencias/hotspots-comerciales-uno.zip', icon: 'zip' },
      { label: 'Abrir notebook', href: '/evidencias/hotspots_uno.ipynb', icon: 'book' },
      { label: 'Abrir aplicación (código)', href: '/evidencias/app.py', icon: 'code' },
      { label: 'Abrir análisis (código)', href: '/evidencias/analisis.py', icon: 'code' },
      { label: 'Ver README original', href: '/evidencias/README.md', icon: 'book' },
      { label: 'Ver documentación del proyecto', href: '/evidencias/README-hotspots.md', icon: 'book' }
    ]
  },
];

const resourceIcon = (icon?: Resource['icon']) => {
  if (icon === 'zip') return <FileArchive size={14}/>;
  if (icon === 'book') return <NotebookTabs size={14}/>;
  return <FileCode2 size={14}/>;
};

export default function Home() {
  return <main>
    <header className="nav-wrap"><nav className="nav container"><a className="brand" href="#inicio">FPA<span>.</span></a><div className="nav-links"><a href="#sobre-mi">Sobre mí</a><a href="#proyectos">Proyectos</a><a href="#logros">Logros</a><a href="#formacion">Formación</a><a href="#contacto">Contacto</a></div><a className="nav-cta" href="#contacto">Hablemos <ArrowUpRight size={15}/></a></nav></header>
    <section id="inicio" className="hero container"><div className="hero-copy"><p className="eyebrow"><span className="status-dot"/> PORTAFOLIO PERSONAL · EL SALVADOR</p><h1>Hola, soy<br/><em>Fátima Paúl.</em></h1><p className="hero-sub">Estudiante de Doctorado en Medicina, apasionada por la ciencia, la innovación y las personas.</p><div className="hero-actions"><a className="button button-dark" href="#proyectos">Conocer mis proyectos <ArrowUpRight size={17}/></a><a className="text-link" href="#sobre-mi">Descubrir más <ArrowDown size={15}/></a></div><div className="hero-meta"><span><MapPin size={14}/> El Salvador</span><span><Microscope size={14}/> Medicina & tecnología</span></div></div><div className="hero-photo-wrap"><div className="photo-frame"><Image src="/images/fatima-profile.png" alt="Fotografía de Fátima Paúl Ayala" fill priority sizes="(max-width: 800px) 85vw, 440px" className="hero-photo"/></div><div className="photo-note"><span className="note-star">✳</span><span>Curiosidad para aprender.<br/>Vocación para ayudar.</span></div><div className="photo-index">01 — 06</div></div></section>
    <div className="ticker"><div className="ticker-inner"><span>CIENCIA</span><b>✳</b><span>MEDICINA</span><b>✳</b><span>INNOVACIÓN</span><b>✳</b><span>LIDERAZGO</span><b>✳</b><span>COMUNIDAD</span><b>✳</b><span>CIENCIA</span><b>✳</b><span>MEDICINA</span></div></div>
    <section id="sobre-mi" className="section container about"><div className="section-kicker">01 / SOBRE MÍ</div><div className="about-grid"><div><h2>Aprender, crear<br/>y <em>servir.</em></h2><p className="lead">Me considero una persona alegre, empática y amigable. Disfruto compartir tiempo con mi familia, conocer nuevos lugares y descubrir nuevas experiencias.</p></div><div className="about-detail"><p>Me apasionan la ciencia y la medicina, pero también encuentro valor en la tecnología, el trabajo en equipo y las iniciativas que generan un impacto positivo. Creo en mantener la curiosidad, aprender constantemente y poner mis capacidades al servicio de los demás.</p><div className="goal-card"><Sparkles size={19}/><div><strong>Mi objetivo profesional</strong><p>Completar el Doctorado en Medicina y continuar mi formación con una especialización en Dermatología.</p></div></div></div></div></section>
    <section className="facts-band"><div className="container facts-grid"><div><span className="fact-label">FORMACIÓN ACTUAL</span><strong>Doctorado en Medicina</strong><small>Universidad de El Salvador</small></div><div><span className="fact-label">IDIOMAS</span><strong>Español · Inglés</strong><small>Nativo · B2</small></div><div><span className="fact-label">INTERESES</span><strong>Ciencia & salud</strong><small>Innovación y aprendizaje</small></div></div></section>
    <section id="proyectos" className="section container projects"><div className="section-head"><div><div className="section-kicker">02 / TRABAJO SELECCIONADO</div><h2>Ideas que toman<br/><em>forma.</em></h2></div><p>Proyectos académicos y personales en los que he explorado la tecnología, el análisis de datos y la resolución de problemas. Cada ficha incluye los archivos disponibles para consultar el trabajo.</p></div><div className="project-grid">{projects.map(p=><article className="project-card" key={p.n}><div className="project-top"><span>{p.n}</span><span className="project-category">{p.category}</span></div><h3>{p.title}</h3><p>{p.desc}</p><div className="project-detail"><strong>Problema y objetivo</strong><p>{p.problem}</p><strong>Solución implementada</strong><p>{p.approach}</p></div><div className="tag-row">{p.tools.map(t=><span key={t}>{t}</span>)}</div><div className="resource-links">{p.external && <a className="project-link" href={p.external} target="_blank" rel="noreferrer">Visitar proyecto XYLA <ArrowUpRight size={15}/></a>}{p.resources.map(r=><a className="project-link" href={r.href} target="_blank" rel="noreferrer" key={r.href}>{resourceIcon(r.icon)} {r.label} <ArrowUpRight size={14}/></a>)}</div></article>)}</div><p className="project-footnote">Los archivos enlazados corresponden al material recibido. En los ejercicios donde no se proporcionaron capturas o resultados de ejecución, se describe la implementación visible en el código sin atribuir resultados no comprobados. INGENIA se presenta como concepto de proyecto, no como aplicación publicada.</p></section>
    <section id="logros" className="section achievements"><div className="container"><div className="section-kicker">03 / EXPERIENCIAS Y LOGROS</div><div className="section-head achievement-head"><h2>Crecer también<br/>es <em>participar.</em></h2><p>Experiencias que han fortalecido mi comunicación, liderazgo, pensamiento crítico y compromiso con la comunidad.</p></div><div className="achievement-columns"><div className="achievement-block"><div className="block-icon"><Award/></div><h3>Reconocimientos y participación</h3><ul><li><span>2026</span><div><strong>MUN La Floresta</strong><small>Participación y Premio a la Diplomacia.</small></div></li><li><span>2025</span><div><strong>MUN La Floresta</strong><small>Participación en modelo de Naciones Unidas.</small></div></li><li><span>2025</span><div><strong>MUN ESEN</strong><small>Participación en modelo de Naciones Unidas.</small></div></li><li><span>2026</span><div><strong>Feria CIMAT · XYLA</strong><small>Ganadora de la categoría de Matemáticas.</small></div></li><li><span>2023</span><div><strong>Empower Youth</strong><small>Participación en programa formativo.</small></div></li><li><span>2025</span><div><strong>MUN for Everyone</strong><small>Participación en programa formativo.</small></div></li></ul></div><div className="achievement-block volunteer-block"><div className="block-icon"><HeartHandshake/></div><h3>Voluntariado y servicio comunitario</h3><p>He participado en iniciativas sociales, ambientales y comunitarias. Estas experiencias me han permitido compartir con distintas comunidades y colaborar en actividades de servicio.</p><div className="volunteer-grid"><article className="volunteer-card"><span className="volunteer-icon"><HomeIcon/></span><div><strong>TECHO</strong><p>Participación en iniciativas de voluntariado comunitario y apoyo a comunidades.</p></div></article><article className="volunteer-card"><span className="volunteer-icon"><Leaf/></span><div><strong>Eco Matías</strong><p>Participación en actividades de compromiso ambiental y cuidado del entorno.</p></div></article><article className="volunteer-card"><span className="volunteer-icon"><Gift/></span><div><strong>Promociones rurales navideñas</strong><p>Colaboración en actividades solidarias de temporada dirigidas a comunidades rurales.</p></div></article><article className="volunteer-card"><span className="volunteer-icon"><HandHeart/></span><div><strong>Visitas a asilos</strong><p>Participación en visitas y espacios de acompañamiento para personas adultas mayores.</p></div></article></div><div className="volunteer-quote">“El conocimiento cobra sentido cuando también nos ayuda a servir.”</div></div></div></div></section>
    <section id="formacion" className="section container education"><div className="section-kicker">04 / FORMACIÓN Y HABILIDADES</div><div className="education-grid"><div><h2>Una base para<br/><em>seguir creciendo.</em></h2><div className="education-item"><span className="edu-mark"><BookOpen/></span><div><small>FORMACIÓN ACTUAL</small><strong>Doctorado en Medicina</strong><p>Universidad de El Salvador</p></div></div><div className="education-item"><span className="edu-mark"><BookOpen/></span><div><small>FORMACIÓN PREUNIVERSITARIA</small><strong>Bachillerato</strong><p>Colegio Villanueva</p></div></div><div className="education-item"><span className="edu-mark"><Award/></span><div><small>CERTIFICACIONES DE EXCEL</small><strong>Microsoft Office Specialist (MOS) Excel</strong><p>Excel Expert</p></div></div><div className="education-item"><span className="edu-mark"><Award/></span><div><small>CERTIFICACIONES DE INGLÉS</small><strong>TOEIC Speaking & Writing</strong><p>TOEIC Listening & Reading</p></div></div><div className="education-item"><span className="edu-mark"><Brain/></span><div><small>PROGRAMAS FORMATIVOS</small><strong>Empower Youth · 2023</strong><p>MUN for Everyone · 2025</p></div></div><div className="education-item"><span className="edu-mark"><Sparkles/></span><div><small>PROGRAMA DE DESARROLLO PROFESIONAL</small><strong>¡Supérate! FRECH</strong><p>Formación complementaria.</p></div></div></div><div className="skills-panel"><h3>Habilidades y herramientas</h3><p className="skills-intro">Herramientas y conocimientos aplicados en actividades y proyectos académicos compartidos:</p><div className="skill-group"><strong><Code2 size={15}/> Programación y desarrollo</strong><p><b>Python:</b> utilizado en regresión lineal, laberinto SIVARLAND y ejercicios de Machine Learning.</p><p><b>Desarrollo web:</b> Next.js, React, TypeScript y Tailwind CSS utilizados para construir este portafolio.</p></div><div className="skill-group"><strong><Brain size={15}/> Datos e inteligencia artificial</strong><p><b>Análisis de datos:</b> Pandas, NumPy y Matplotlib para organizar, procesar y visualizar datos.</p><p><b>Machine Learning:</b> fundamentos de regresión lineal, K-Means y KNN mediante scikit-learn.</p><p><b>Datos geográficos:</b> experiencia de proyecto con Streamlit, Folium y consultas a OpenStreetMap.</p></div><div className="skill-group"><strong><Award size={15}/> Productividad y competencias personales</strong><p><b>Microsoft Excel:</b> formación acreditada mediante MOS Excel y Excel Expert.</p><p><b>Comunicación y diplomacia:</b> participación en Modelos de Naciones Unidas y reconocimiento a la Diplomacia.</p><p><b>Colaboración:</b> participación en proyectos académicos y actividades de voluntariado.</p></div><p className="skills-note">La lista describe herramientas utilizadas en los trabajos disponibles; no representa una certificación ni afirma un nivel avanzado de dominio en programación.</p></div></div></section>
    <section id="contacto" className="contact-section"><div className="container contact-grid"><div><div className="section-kicker light-kicker">05 / CONTACTO</div><h2>¿Conversamos<br/>sobre una <em>idea?</em></h2><p>Estoy abierta a conectar, aprender y explorar nuevas oportunidades académicas y colaborativas.</p><a className="email-link" href="mailto:fatimapaulayala02@gmail.com"><Mail size={18}/> fatimapaulayala02@gmail.com <ArrowUpRight size={16}/></a><a className="github-link" href="https://github.com/fatiipaul/PracticasF-timaPa-l0" target="_blank" rel="noreferrer">Ver mi GitHub <ArrowUpRight size={16}/></a></div><ContactForm/></div></section>
    <footer className="footer"><div className="container footer-inner"><a className="brand" href="#inicio">FPA<span>.</span></a><span>Diseñado y desarrollado como portafolio personal.</span><span>© {new Date().getFullYear()} Fátima Paúl Ayala</span></div></footer>
  </main>;
}

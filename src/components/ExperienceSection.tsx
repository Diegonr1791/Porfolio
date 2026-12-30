type Job = {
  company: string
  location: string
  stack: string[]
  roles: { title: string; period: string; bullets: string[] }[]
  systems: { name: string; text: string }[]
}

const JOBS: Job[] = [
  {
    company: 'LISIT',
    location: 'Chile, remoto',
    stack: ['React', 'TypeScript', 'React Native', '.NET', 'Razor'],
    roles: [
      {
        title: 'Fullstack Developer',
        period: 'Nov 2023 – Presente',
        bullets: [
          'Sistemas web construidos desde cero: participé en el system design del lado del frontend y propuse la infraestructura y las tecnologías a utilizar.',
          'Arquitectura por funcionalidades en React y TypeScript: cada módulo reúne sus pantallas, hooks, llamadas a la API y tests.',
          'Desarrollo fullstack con .NET y Razor en el sistema Vulnerabilidades y mantenimiento de sistemas legacy en .NET MVC.',
          'Entrega de 4 a 5 features por sprint de punta a punta en aplicaciones web y mobile con React y React Native.',
          'Integración de Firebase para autenticación y datos en tiempo real, con más de 10.000 usuarios activos.',
          'Reducción de alrededor del 25% en el tiempo de desarrollo de pantallas con MUI, Chakra UI, NativeBase y Tailwind CSS, y mejora de aproximadamente un 20% en los tiempos de carga con Next.js y Nest.js.',
          'Reducción de un 30% en el tiempo de detección y resolución de bugs con Sentry; tests con Jest y calidad con SonarQube.',
        ],
      },
    ],
    systems: [
      {
        name: 'MCO',
        text: 'Sistema de Monitoreo y Control Operacional. Reúne el estado de la operación en un solo lugar para seguirla y controlarla.',
      },
      {
        name: 'SET',
        text: 'Sistema de Encuestas de Terreno. Digitaliza las encuestas que se hacen en terreno y ordena sus respuestas.',
      },
      {
        name: 'Reportes de gestión',
        text: 'Presenta la información de gestión en reportes claros, para apoyar la toma de decisiones.',
      },
      {
        name: 'ASICAM',
        text: 'Asignación y programación de camiones para el transporte forestal.',
      },
      {
        name: 'Sistema de Inventarios',
        text: 'Registro y consulta de inventarios, para tener la información ordenada y al día.',
      },
      {
        name: 'Vulnerabilidades',
        text: 'Registro y seguimiento de vulnerabilidades, para saber cuáles hay y en qué estado están.',
      },
      {
        name: 'Ciberseguridad TI',
        text: 'Centraliza la información de ciberseguridad del área de TI.',
      },
    ],
  },
  {
    company: 'clicOH',
    location: 'Argentina',
    stack: ['React', 'React Native'],
    roles: [
      {
        title: 'React / React Native Developer (Ssr. desde febrero 2023)',
        period: 'Dic 2021 – Oct 2023',
        bullets: [
          'Desarrollo de la web, App Driver y App Warehouse con React y React Native.',
          'Participación en decisiones técnicas usadas por más de 5 equipos y nuevas funcionalidades que mejoraron la retención de usuarios en la app mobile.',
          'Documentación de más de 20 endpoints REST con Swagger y code reviews semanales, en equipos Scrum y Kanban.',
        ],
      },
      {
        title: 'Backend / Tech Analyst',
        period: 'Jun 2021 – Dic 2021',
        bullets: ['Análisis técnico y soporte a procesos backend.'],
      },
    ],
    systems: [
      { name: 'Web', text: 'El sitio completo de la empresa.' },
      { name: 'App Driver', text: 'App mobile para la logística de los transportistas.' },
      { name: 'App Warehouse', text: 'App mobile para gestionar inventarios y warehouses.' },
    ],
  },
]

const EARLIER_JOBS = [
  {
    title: 'Desarrollador Web y BI Analyst',
    company: 'Dicsys',
    period: 'Ago 2020 – Jun 2021',
    text: 'Soluciones web y reportes de Business Intelligence para decisiones internas.',
  },
  {
    title: 'Desarrollador .NET',
    company: 'RM Soluciones IT',
    period: '2016 – 2017',
    text: 'Desarrollo de software con tecnología .NET.',
  },
]

const AI_LEARNING = [
  'Integración de LLMs en aplicaciones a través de APIs de IA, con prompt engineering y salidas estructuradas (JSON con esquema fijo).',
  'RAG (Retrieval-Augmented Generation), para que un modelo responda a partir de documentos propios.',
  'Agentes e IA agéntica: modelos que usan herramientas y resuelven tareas en varios pasos.',
  'Desarrollo asistido por IA con Claude Code: augmented coding y vibe coding.',
]

const ROW = 'grid gap-6 border-t border-ink-line py-10 lg:grid-cols-[15rem_1fr] lg:gap-12'

function ExperienceSection() {
  return (
    <section id="experiencia" className="section-shell pt-16 sm:pt-24">
      <h2 className="section-title">Experiencia</h2>

      <div className="mt-10">
        <article className={ROW}>
          <div>
            <h3 className="font-sans text-3xl font-bold text-paper">Formación en IA</h3>
            <p className="mt-1 text-paper-faint">Autodidacta y con cursos</p>
          </div>
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
              <h4 className="text-2xl font-bold text-paper">AI Engineering</h4>
              <p className="text-sm text-paper-faint">Presente</p>
            </div>
            <p className="mt-3 max-w-2xl leading-relaxed text-paper-dim">
              En paralelo a mi trabajo, me formo por mi cuenta y con cursos, y aplico lo que
              aprendo en mis proyectos personales.
            </p>
            <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 leading-relaxed text-paper-dim marker:text-paper-faint">
              {AI_LEARNING.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
          </div>
        </article>

        {JOBS.map((job) => (
          <article key={job.company} className={ROW}>
            <div>
              <h3 className="font-sans text-3xl font-bold text-paper">{job.company}</h3>
              <p className="mt-1 text-paper-faint">{job.location}</p>
              <ul aria-label={`Stack en ${job.company}`} className="mt-4 flex flex-wrap gap-2">
                {job.stack.map((item) => (
                  <li key={item} className="pill">
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="space-y-8">
                {job.roles.map((role) => (
                  <div key={role.title}>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <h4 className="text-2xl font-bold text-paper">{role.title}</h4>
                      <p className="text-sm text-paper-faint">{role.period}</p>
                    </div>
                    <ul className="mt-3 max-w-2xl list-disc space-y-1.5 pl-5 leading-relaxed text-paper-dim marker:text-paper-faint">
                      {role.bullets.map((bullet) => (
                        <li key={bullet}>{bullet}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <h4 className="mt-9 text-xl font-bold text-paper">Sistemas en los que trabajé</h4>
              <dl className="mt-4 grid gap-x-10 gap-y-4 sm:grid-cols-2">
                {job.systems.map((system) => (
                  <div key={system.name}>
                    <dt className="font-semibold text-paper">{system.name}</dt>
                    <dd className="text-sm leading-relaxed text-paper-dim">{system.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </article>
        ))}

        <div className={ROW}>
          <h3 className="font-sans text-3xl font-bold text-paper">Antes</h3>
          <div className="space-y-6">
            {EARLIER_JOBS.map((job) => (
              <div key={job.company}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h4 className="text-2xl font-bold text-paper">{job.title}</h4>
                  <p className="text-sm text-paper-faint">{job.period}</p>
                </div>
                <p className="mt-1 leading-relaxed text-paper-dim">
                  {job.company}. {job.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection

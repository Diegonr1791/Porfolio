import { PROFILE } from '../data/profile'

const LINKS = [
  { label: 'GitHub', href: PROFILE.github },
  { label: 'LinkedIn', href: PROFILE.linkedin },
]

function Hero() {
  return (
    <section
      id="top"
      className="section-shell grid items-center gap-12 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-[1.05fr_1fr] lg:gap-14"
    >
      <div>
        <h1 className="font-sans text-5xl font-extrabold leading-none tracking-tight text-paper sm:text-6xl">
          {PROFILE.name}
        </h1>
        <p className="mt-3 font-sans text-4xl font-medium leading-tight text-paper sm:text-5xl">
          Fullstack Developer con foco en IA
        </p>

        <p className="mt-6 max-w-prose text-lg leading-relaxed text-paper-dim">
          Construyo productos web y mobile hace más de 4 años. Hoy trabajo sobre todo con
          Python, FastAPI y React, integro LLMs en mis proyectos y desarrollo otros con RAG y
          agentes de IA.
        </p>
        <p className="mt-3 text-paper-dim">Córdoba, Argentina. Abierto a trabajo remoto.</p>

        <div className="mt-8 flex flex-wrap gap-3">
          <a
            href="#proyectos"
            className="inline-flex items-center bg-signal px-4 py-3 font-bold sm:px-6 text-ink transition-colors hover:bg-paper"
          >
            Ver proyectos
          </a>
          <a
            href={PROFILE.cv}
            download
            className="inline-flex items-center border-2 border-signal px-4 py-2.5 font-bold text-paper transition-colors hover:bg-signal hover:text-ink sm:px-6"
          >
            Descargar CV
          </a>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              {link.label}
            </a>
          ))}
          <a href={`mailto:${PROFILE.email}`} className="text-link">
            {PROFILE.email}
          </a>
        </div>
      </div>

      <figure>
        <img
          src="/proyectos/phr-revision.webp"
          width={1440}
          height={900}
          alt="Pantalla de PHR: el informe de laboratorio original a la izquierda y, a la derecha, los valores extraídos y estructurados, con los datos dudosos marcados."
          className="h-auto w-full"
        />
        <figcaption className="mt-3 text-sm text-paper-faint">
          PHR, uno de mis proyectos: un pipeline de IA extrae los datos de un informe de laboratorio, los
          normaliza, los valida y devuelve resultados estructurados para revisar. Datos inventados.
        </figcaption>
      </figure>
    </section>
  )
}

export default Hero

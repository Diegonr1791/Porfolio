import type { Project } from '../data/projects'

function ProjectAccordion({ project }: { project: Project }) {
  const PointList = project.ordered ? 'ol' : 'ul'

  return (
    <details className="accordion border-t border-paper-faint/30 last:border-b">
      <summary className="group flex cursor-pointer items-start justify-between gap-5 py-8 sm:gap-8">
        <div className="flex flex-1 flex-col gap-5 sm:flex-row sm:gap-8">
          <img
            src={project.thumbnail}
            alt=""
            className="accordion-thumb aspect-[16/9] w-full shrink-0 object-cover object-left-top sm:w-64 lg:w-80"
          />
          <div>
            <h3 className="font-sans text-3xl font-bold text-signal transition-colors group-hover:text-paper sm:text-4xl">
              {project.title}
            </h3>
            <p className="mt-2 max-w-prose text-lg leading-relaxed text-paper">{project.summary}</p>
            <ul aria-label="Tecnologías principales" className="accordion-highlights mt-4 flex flex-wrap gap-2">
              {project.highlights.map((item) => (
                <li key={item} className="pill">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="accordion-icon mt-1 h-7 w-7 shrink-0 fill-none stroke-signal stroke-2"
        >
          <path d="M4 12h16" />
          <path d="M12 4v16" className="accordion-icon-bar" />
        </svg>
      </summary>

      <div className="pb-14 pt-2">
        <p className="max-w-prose leading-relaxed text-paper-dim">{project.description}</p>

        <div className={`mt-8 grid items-start gap-6 ${project.imageColumns}`}>
          {project.images.map((image) => (
            <figure key={image.src}>
              <a href={image.src} target="_blank" rel="noreferrer" className="block">
                <img
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  loading="lazy"
                  alt={image.alt}
                  className="h-auto w-full"
                />
              </a>
              <figcaption className="mt-3 text-sm text-paper-faint">{image.caption}</figcaption>
            </figure>
          ))}
        </div>

        <PointList
          className={`mt-10 grid gap-8 ${
            project.points.length === 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'
          }`}
        >
          {project.points.map((point, i) => (
            <li key={point.title}>
              <h4 className="text-xl font-bold text-paper">
                {project.ordered && `${i + 1}. `}
                {point.title}
              </h4>
              <p className="mt-2 leading-relaxed text-paper-dim">{point.text}</p>
            </li>
          ))}
        </PointList>

        <ul aria-label="Tecnologías" className="mt-10 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <li key={tag} className="pill">
              {tag}
            </li>
          ))}
        </ul>

        <h4 className="mt-12 text-2xl font-bold text-paper">Cómo lo desplegué</h4>
        <dl className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {project.deploy.map((item) => (
            <div key={item.part}>
              <dt className="font-semibold text-paper">{item.part}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-paper-dim">{item.text}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
          {project.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </details>
  )
}

export default ProjectAccordion

import { PERSONAL_PROJECTS } from '../data/projects'
import ProjectAccordion from './ProjectAccordion'

function PersonalProjectsSection() {
  return (
    <section id="proyectos" className="bg-ink-soft py-16 sm:py-24">
      <div className="section-shell">
        <h2 className="section-title">Proyectos personales</h2>
        <div className="mt-10">
          {PERSONAL_PROJECTS.map((project) => (
            <ProjectAccordion key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default PersonalProjectsSection

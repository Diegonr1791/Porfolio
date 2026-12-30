import { PROFILE } from '../data/profile'

function Footer() {
  return (
    <footer id="contacto" className="border-t border-ink-line">
      <div className="section-shell py-16 sm:py-20">
        <h2 className="section-title">
          Hablemos.
        </h2>
        <p className="mt-3 max-w-prose text-paper-dim">
          Si buscás a alguien que lleve un producto con Python, React e IA de la idea a producción, escribime.
        </p>

        <a
          href={`mailto:${PROFILE.email}`}
          className="mt-6 inline-block font-sans text-2xl font-bold text-signal underline decoration-signal-dim underline-offset-4 transition-colors hover:text-paper sm:text-3xl"
        >
          {PROFILE.email}
        </a>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-ink-line pt-6">
          <div className="flex gap-6">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="text-link text-sm"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="text-link text-sm"
            >
              LinkedIn
            </a>
          </div>
          <p className="text-sm text-paper-faint">
            Córdoba, Argentina
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

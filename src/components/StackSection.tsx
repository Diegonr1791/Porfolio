const STACK_GROUPS = [
  {
    title: 'Python',
    note: 'Lo que más uso hoy',
    items: ['FastAPI', 'SQLAlchemy', 'Pydantic'],
  },
  {
    title: 'IA',
    items: [
      'APIs de IA',
      'LLMs',
      'RAG',
      'Agentes',
      'Claude Code',
      'Augmented coding',
      'Vibe coding',
    ],
  },
  {
    title: 'Frontend y mobile',
    items: ['React', 'React Native', 'Next.js', 'TypeScript', 'Tailwind CSS'],
  },
  { title: 'Backend con Node y .NET', items: ['Node.js', 'Nest.js', '.NET', 'Razor'] },
  { title: 'Testing y CI/CD', items: ['pytest', 'Jest', 'GitHub Actions', 'Docker'] },
  { title: 'Datos y nube', items: ['PostgreSQL', 'Firebase', 'Cloudflare', 'Render'] },
]

function StackSection() {
  return (
    <section id="stack" className="section-shell py-16 sm:py-24">
      <h2 className="section-title">Stack técnico</h2>

      <dl className="mt-10 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {STACK_GROUPS.map((group) => (
          <div key={group.title}>
            <dt className="flex flex-wrap items-baseline gap-x-3">
              <span className="font-sans text-2xl font-bold text-paper">{group.title}</span>
              {group.note && <span className="text-sm text-paper-faint">{group.note}</span>}
            </dt>
            <dd className="mt-3">
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li key={item} className="pill">
                    {item}
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

export default StackSection

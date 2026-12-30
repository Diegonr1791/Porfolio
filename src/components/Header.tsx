const NAV_LINKS = [
  { href: "#proyectos", label: "Proyectos" },
  { href: "#experiencia", label: "Experiencia" },
  { href: "#stack", label: "Stack" },
  { href: "#contacto", label: "Contacto" },
];

function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-ink-line/70 bg-ink/90 backdrop-blur">
      <div className="section-shell flex h-16 items-center justify-between">
        <a
          href="#top"
          className="hidden font-sans text-xl font-bold text-paper sm:block"
        >
          Portfolio Web
        </a>

        <nav aria-label="Navegación principal" className="w-full sm:w-auto">
          <ul className="flex items-center justify-between sm:gap-8">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="link-underline inline-block py-2 text-sm font-medium text-paper-dim"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;

export type Project = {
  id: string
  title: string
  summary: string
  description: string
  images: { src: string; width: number; height: number; alt: string; caption: string }[]
  /** Clase de columnas en escritorio, para que las capturas queden a la misma altura. */
  imageColumns: string
  /** Captura que se ve con el proyecto cerrado. */
  thumbnail: string
  /** Tecnologías que se ven con el proyecto cerrado. */
  highlights: string[]
  /** true si los puntos son pasos en orden: se muestran numerados. */
  ordered: boolean
  points: { title: string; text: string }[]
  tags: string[]
  deploy: { part: string; text: string }[]
  links: { label: string; url: string }[]
}

export const PERSONAL_PROJECTS: Project[] = [
  {
    id: 'phr',
    title: 'PHR, historia clínica personal',
    summary:
      'Convierte informes de laboratorio en datos estructurados con un pipeline de IA, y muestra cómo evolucionan junto con la medicación.',
    description:
      'Cada laboratorio entrega sus resultados con un formato distinto, en PDF o en foto. PHR los procesa de punta a punta: un modelo multimodal extrae los datos, el backend los normaliza y los valida, y la salida son resultados comparables entre sí, listos para revisar y graficar. Nada queda como definitivo hasta que la persona lo confirma.',
    imageColumns: 'lg:grid-cols-[1.6fr_2.118fr]',
    thumbnail: '/proyectos/phr-evolucion.webp',
    highlights: ['Python', 'Gemini', 'React'],
    images: [
      {
        src: '/proyectos/phr-revision.webp',
        width: 1440,
        height: 900,
        alt: 'Pantalla de revisión de PHR: el PDF original a la izquierda y, a la derecha, los valores ya estructurados, con los datos dudosos marcados.',
        caption: 'La salida del pipeline, lista para revisar al lado del original. Datos inventados.',
      },
      {
        src: '/proyectos/phr-evolucion.webp',
        width: 1440,
        height: 680,
        alt: 'Gráfico de evolución de PHR con cinco análisis de química clínica entre 2023 y 2026.',
        caption: 'Evolución de cada análisis según su valor de referencia.',
      },
    ],
    ordered: true,
    points: [
      {
        title: 'Extrae',
        text: 'Gemini procesa el PDF o la foto, separa cada resultado en nombre, valor, unidad y referencia, y devuelve un JSON validado contra un esquema fijo.',
      },
      {
        title: 'Transforma',
        text: 'El backend convierte los textos en números, normaliza unidades y rangos, y asocia cada análisis con un catálogo propio.',
      },
      {
        title: 'Valida',
        text: 'Contrasta los valores con el texto del PDF y marca faltantes, duplicados, unidades inusuales y números ambiguos.',
      },
      {
        title: 'Devuelve',
        text: 'Entrega los resultados para revisar junto al original. Lo que la persona confirma pasa a los gráficos de evolución.',
      },
    ],
    tags: ['Python', 'FastAPI', 'PostgreSQL', 'Gemini', 'React 19', 'TypeScript', 'Tailwind CSS'],
    deploy: [
      { part: 'Web', text: 'Cloudflare Workers, que también hace de proxy hacia la API.' },
      { part: 'API', text: 'Contenedor Docker en Render, con las migraciones al arrancar.' },
      { part: 'Datos', text: 'PostgreSQL en Neon y archivos en Cloudflare R2.' },
      {
        part: 'CI/CD',
        text: 'GitHub Actions. La API se publica sola cuando la CI está en verde.',
      },
    ],
    links: [
      { label: 'Código de la API', url: 'https://github.com/Diegonr1791/PHR-Back' },
      { label: 'Código de la web', url: 'https://github.com/Diegonr1791/PHR-Front' },
    ],
  },
  {
    id: 'nordico',
    title: 'Nordico SGS, stock y costos',
    summary: 'Gestiona el stock, los costos y los precios de un comercio de reventa.',
    description:
      'Un sistema para un comercio con depósito, que se usa desde la PC o el celular y responde tres preguntas de todos los días.',
    imageColumns: 'lg:grid-cols-2',
    thumbnail: '/proyectos/nordico-inicio.webp',
    highlights: ['Python', 'PostgreSQL', 'React'],
    images: [
      {
        src: '/proyectos/nordico-inicio.webp',
        width: 1440,
        height: 900,
        alt: 'Pantalla de inicio de Nordico SGS con inventario valorizado, ventas, margen del mes y tareas pendientes.',
        caption: 'Control diario: ventas, margen y lo que hay para hacer hoy. Datos de ejemplo.',
      },
      {
        src: '/proyectos/nordico-reportes.webp',
        width: 1440,
        height: 900,
        alt: 'Reporte de ventas de Nordico SGS con el acumulado del mes, el margen bruto por semana y lo más vendido.',
        caption: 'Reporte de ventas y margen contra el período anterior.',
      },
    ],
    ordered: false,
    points: [
      {
        title: 'Cuánto hay',
        text: 'Ingresos, egresos y conteos a ciegas, con trazabilidad de cada movimiento.',
      },
      {
        title: 'Cuánto cuesta',
        text: 'Costeo por promedio ponderado en pesos y, en paralelo, en dólares.',
      },
      {
        title: 'A cuánto venderlo',
        text: 'Precios sugeridos por margen, con aviso cuando conviene actualizarlos.',
      },
    ],
    tags: ['Python', 'FastAPI', 'SQLAlchemy', 'PostgreSQL', 'React', 'TypeScript', 'Tailwind CSS'],
    deploy: [
      { part: 'Web', text: 'Cloudflare Workers, que también hace de proxy hacia la API.' },
      { part: 'API', text: 'Render, configurado como código, con las migraciones al arrancar.' },
      {
        part: 'Datos',
        text: 'PostgreSQL en Neon y archivos en Cloudflare R2, con backup cada noche.',
      },
      {
        part: 'CI/CD',
        text: 'GitHub Actions. Pruebas y producción se publican solas con la CI en verde, seguidas de un smoke test.',
      },
    ],
    links: [
      { label: 'Abrir la app', url: 'https://nordico-sgs-pruebas.diegonr1791.workers.dev/' },
      { label: 'Código en GitHub', url: 'https://github.com/Diegonr1791/nordico-sgs' },
    ],
  },
]

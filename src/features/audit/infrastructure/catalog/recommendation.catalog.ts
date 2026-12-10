import type { Recommendation } from "@/features/audit/models/recommendation.model";

/**
 * Catálogo curado de recomendaciones.
 *
 * Los IDs son estables y no se traducen. Los textos viven en `es` y `en`
 * dentro del propio catálogo; no se traducen en runtime.
 */
export const RECOMMENDATION_CATALOG_VERSION = "1.0.0";

export const RECOMMENDATIONS = [
  {
    id: "optimize-lcp-image",
    categoryId: "performance",
    severity: "critical",
    impact: 10,
    effort: 4,
    title: {
      es: "Optimiza la imagen principal (LCP)",
      en: "Optimize the main image (LCP)",
    },
    description: {
      es: "La imagen más grande visible tarda en cargar y suele ser el elemento LCP. Un LCP lento hace que la página se sienta pesada y reduce la conversión.",
      en: "The largest visible image takes too long to load and is often the LCP element. A slow LCP makes the page feel heavy and reduces conversion.",
    },
    fix: {
      es: 'Comprime y redimensiona la imagen, sírvela en AVIF o WebP y usa fetchpriority="high" en la imagen principal. Evita aplicarle lazy loading.',
      en: 'Compress and resize the image, serve it as AVIF or WebP, and use fetchpriority="high" on the main image. Do not lazy-load it.',
    },
    lighthouseAuditIds: [
      "largest-contentful-paint",
      "prioritize-lcp-image",
      "uses-responsive-images",
    ],
  },
  {
    id: "preload-critical-fonts",
    categoryId: "performance",
    severity: "high",
    impact: 7,
    effort: 3,
    title: {
      es: "Precarga las fuentes críticas",
      en: "Preload critical fonts",
    },
    description: {
      es: "Las fuentes bloquean el texto visible y pueden retrasar el primer renderizado. Cada archivo adicional de fuente aumenta ese retraso.",
      en: "Fonts block visible text and can delay the first render. Every additional font file adds to that delay.",
    },
    fix: {
      es: "Limita las familias y pesos, sirve las fuentes en WOFF2, aplica font-display: swap y precarga solo la fuente que usa el encabezado principal.",
      en: "Limit families and weights, serve fonts as WOFF2, apply font-display: swap, and preload only the font used by the main heading.",
    },
    lighthouseAuditIds: ["font-display", "preload-fonts", "font-size"],
  },
  {
    id: "remove-unused-javascript",
    categoryId: "performance",
    severity: "high",
    impact: 8,
    effort: 6,
    title: {
      es: "Elimina JavaScript que no se usa",
      en: "Remove unused JavaScript",
    },
    description: {
      es: "El navegador descarga, parsea y ejecuta código que la página no necesita. Ese trabajo compite por la CPU y retrasa la interactividad.",
      en: "The browser downloads, parses, and executes code the page does not need. That work competes for CPU and delays interactivity.",
    },
    fix: {
      es: "Revisa el bundle por ruta, elimina imports sin uso, divide componentes pesados y carga widgets de terceros solo cuando sean necesarios.",
      en: "Review the bundle per route, remove unused imports, split heavy components, and load third-party widgets only when needed.",
    },
    lighthouseAuditIds: ["unused-javascript", "unused-css-rules"],
  },
  {
    id: "eliminate-render-blocking-resources",
    categoryId: "performance",
    severity: "high",
    impact: 8,
    effort: 5,
    title: {
      es: "Elimina los recursos que bloquean el renderizado",
      en: "Eliminate render-blocking resources",
    },
    description: {
      es: "CSS y scripts en el head impiden que el navegador pinte la página hasta descargarlos. Esto retrasa la primera pintura y empeora la percepción de velocidad.",
      en: "CSS and scripts in the head stop the browser from painting until they download. This delays first paint and makes the page feel slower.",
    },
    fix: {
      es: "Incluye solo el CSS crítico, aplaza scripts que no sean necesarios para el primer render y usa atributos async o defer cuando corresponda.",
      en: "Inline only critical CSS, defer scripts that are not needed for the first render, and use async or defer where appropriate.",
    },
    lighthouseAuditIds: [
      "render-blocking-resources",
      "render-blocking-insight",
    ],
  },
  {
    id: "enable-text-compression",
    categoryId: "performance",
    severity: "high",
    impact: 7,
    effort: 2,
    title: {
      es: "Activa la compresión de texto",
      en: "Enable text compression",
    },
    description: {
      es: "HTML, CSS y JavaScript se envían sin comprimir, lo que aumenta el peso de la transferencia y el tiempo de descarga en conexiones lentas.",
      en: "HTML, CSS, and JavaScript are sent uncompressed, increasing transfer size and download time on slow connections.",
    },
    fix: {
      es: "Activa Brotli o gzip en el servidor o CDN para HTML, CSS, JavaScript, JSON y SVG.",
      en: "Enable Brotli or gzip on the server or CDN for HTML, CSS, JavaScript, JSON, and SVG.",
    },
    lighthouseAuditIds: ["uses-text-compression"],
  },
  {
    id: "serve-modern-image-formats",
    categoryId: "performance",
    severity: "medium",
    impact: 6,
    effort: 4,
    title: {
      es: "Sirve imágenes en formatos modernos",
      en: "Serve images in modern formats",
    },
    description: {
      es: "Las imágenes en JPEG o PNG suelen pesar más que sus equivalentes en AVIF o WebP. Ese peso extra retrasa la carga y consume datos móviles.",
      en: "JPEG or PNG images are often heavier than their AVIF or WebP equivalents. That extra weight delays loading and consumes mobile data.",
    },
    fix: {
      es: "Convierte las imágenes a AVIF o WebP, mantén un fallback cuando sea necesario y usa srcset para servir el tamaño adecuado.",
      en: "Convert images to AVIF or WebP, keep a fallback when needed, and use srcset to serve the right size.",
    },
    lighthouseAuditIds: ["modern-image-formats", "uses-optimized-images"],
  },
  {
    id: "reserve-image-space",
    categoryId: "performance",
    severity: "medium",
    impact: 6,
    effort: 2,
    title: {
      es: "Reserva espacio para las imágenes",
      en: "Reserve space for images",
    },
    description: {
      es: "Las imágenes sin dimensiones explícitas empujan el contenido cuando terminan de cargar. Ese salto visual molesta al usuario y empeora el CLS.",
      en: "Images without explicit dimensions push content when they finish loading. That visual jump annoys users and worsens CLS.",
    },
    fix: {
      es: "Define width y height, o usa aspect-ratio, en todas las imágenes y vídeos para reservar su espacio antes de cargarlos.",
      en: "Set width and height, or use aspect-ratio, on all images and videos to reserve their space before loading.",
    },
    lighthouseAuditIds: ["unsized-images", "cumulative-layout-shift"],
  },
  {
    id: "improve-server-response-time",
    categoryId: "performance",
    severity: "high",
    impact: 8,
    effort: 5,
    title: {
      es: "Reduce el tiempo de respuesta del servidor",
      en: "Improve server response time",
    },
    description: {
      es: "El servidor tarda en devolver el HTML y retrasa todo lo demás. Ninguna optimización del cliente puede compensar una respuesta inicial lenta.",
      en: "The server takes too long to return HTML and delays everything else. No client-side optimization can compensate for a slow initial response.",
    },
    fix: {
      es: "Mide el TTFB, revisa consultas lentas, añade caché en la capa adecuada y considera una región de despliegue más cercana a tus usuarios.",
      en: "Measure TTFB, review slow queries, add caching at the right layer, and consider a deployment region closer to your users.",
    },
    lighthouseAuditIds: ["server-response-time", "time-to-first-byte"],
  },
  {
    id: "leverage-browser-caching",
    categoryId: "performance",
    severity: "medium",
    impact: 5,
    effort: 2,
    title: {
      es: "Usa caché de navegador para los recursos estáticos",
      en: "Leverage browser caching for static assets",
    },
    description: {
      es: "Los recursos estáticos se vuelven a descargar en cada visita. Una caché corta desperdicia ancho de banda y hace más lenta la navegación repetida.",
      en: "Static assets are downloaded again on every visit. Short cache lifetimes waste bandwidth and slow down repeat navigation.",
    },
    fix: {
      es: "Sirve assets con nombres versionados y define Cache-Control de larga duración para CSS, JavaScript, fuentes e imágenes.",
      en: "Serve assets with versioned names and set long-lived Cache-Control headers for CSS, JavaScript, fonts, and images.",
    },
    lighthouseAuditIds: ["uses-long-cache-ttl"],
  },
  {
    id: "minify-css-and-javascript",
    categoryId: "performance",
    severity: "low",
    impact: 4,
    effort: 2,
    title: {
      es: "Minifica CSS y JavaScript",
      en: "Minify CSS and JavaScript",
    },
    description: {
      es: "El código sin minificar incluye espacios, comentarios y nombres largos que aumentan el peso de la transferencia sin aportar funcionalidad.",
      en: "Unminified code includes whitespace, comments, and long names that increase transfer size without adding functionality.",
    },
    fix: {
      es: "Activa la minificación en el build de producción y verifica que el servidor no esté sirviendo los archivos de desarrollo.",
      en: "Enable minification in the production build and verify the server is not serving development files.",
    },
    lighthouseAuditIds: ["unminified-css", "unminified-javascript"],
  },
  {
    id: "reduce-page-weight",
    categoryId: "performance",
    severity: "medium",
    impact: 6,
    effort: 5,
    title: {
      es: "Reduce el peso total de la página",
      en: "Reduce total page weight",
    },
    description: {
      es: "La página transfiere más datos de los necesarios. En móvil, el exceso de peso aumenta el tiempo de carga y el consumo de datos.",
      en: "The page transfers more data than needed. On mobile, excess weight increases load time and data usage.",
    },
    fix: {
      es: "Revisa las solicitudes más pesadas, elimina recursos sin uso, comprime imágenes y limita las librerías de terceros.",
      en: "Review the heaviest requests, remove unused resources, compress images, and limit third-party libraries.",
    },
    lighthouseAuditIds: ["total-byte-weight", "enormous-payloads"],
  },
  {
    id: "reduce-main-thread-work",
    categoryId: "performance",
    severity: "high",
    impact: 8,
    effort: 7,
    title: {
      es: "Reduce el trabajo del hilo principal",
      en: "Reduce main-thread work",
    },
    description: {
      es: "El navegador dedica demasiado tiempo a ejecutar JavaScript y actualizar el DOM. Mientras el hilo principal está ocupado, los clics y el scroll se sienten lentos.",
      en: "The browser spends too much time executing JavaScript and updating the DOM. While the main thread is busy, clicks and scrolling feel sluggish.",
    },
    fix: {
      es: "Divide tareas largas, mueve trabajo pesado a un Web Worker, reduce listeners globales y evita hidratar componentes que no son interactivos.",
      en: "Split long tasks, move heavy work to a Web Worker, reduce global listeners, and avoid hydrating components that are not interactive.",
    },
    lighthouseAuditIds: [
      "mainthread-work-breakdown",
      "long-tasks",
      "bootup-time",
    ],
  },
  {
    id: "add-document-title",
    categoryId: "seo",
    severity: "critical",
    impact: 10,
    effort: 1,
    title: {
      es: "Define un título único para la página",
      en: "Set a unique page title",
    },
    description: {
      es: "La página no tiene un título descriptivo o lo repite en varias URLs. El título es uno de los primeros criterios que usan los buscadores y el usuario para entender el resultado.",
      en: "The page has no descriptive title or repeats it across URLs. The title is one of the first signals search engines and users use to understand a result.",
    },
    fix: {
      es: "Añade un title único de 50–60 caracteres que describa la página e incluya la marca cuando aporte contexto.",
      en: "Add a unique 50–60 character title that describes the page and includes the brand when it adds context.",
    },
    lighthouseAuditIds: ["document-title"],
  },
  {
    id: "write-meta-description",
    categoryId: "seo",
    severity: "high",
    impact: 8,
    effort: 1,
    title: {
      es: "Escribe una meta descripción útil",
      en: "Write a useful meta description",
    },
    description: {
      es: "La página no tiene meta description o es genérica. El buscador puede usarla como resumen y una buena descripción mejora el CTR.",
      en: "The page has no meta description or it is generic. Search engines may use it as a summary, and a good description improves CTR.",
    },
    fix: {
      es: "Añade una descripción única de 120–155 caracteres que explique el valor de la página y termine con una llamada a la acción.",
      en: "Add a unique 120–155 character description that explains the page's value and ends with a call to action.",
    },
    lighthouseAuditIds: ["meta-description"],
  },
  {
    id: "use-crawlable-links",
    categoryId: "seo",
    severity: "high",
    impact: 7,
    effort: 3,
    title: {
      es: "Usa enlaces rastreables",
      en: "Use crawlable links",
    },
    description: {
      es: "La navegación depende de JavaScript o de elementos que no son enlaces. Los buscadores pueden no descubrir esas URLs y perder contenido importante.",
      en: "Navigation depends on JavaScript or non-link elements. Search engines may fail to discover those URLs and miss important content.",
    },
    fix: {
      es: "Usa etiquetas <a> con un atributo href real para la navegación principal y evita onclick como única forma de navegar.",
      en: "Use <a> tags with a real href for primary navigation and avoid onclick as the only way to navigate.",
    },
    lighthouseAuditIds: ["crawlable-anchors"],
  },
  {
    id: "implement-hreflang",
    categoryId: "seo",
    severity: "medium",
    impact: 6,
    effort: 4,
    title: {
      es: "Declara las versiones de idioma con hreflang",
      en: "Declare language versions with hreflang",
    },
    description: {
      es: "El sitio tiene contenido en varios idiomas sin relaciones hreflang completas. Los buscadores pueden mostrar la versión equivocada a cada usuario.",
      en: "The site has multilingual content without complete hreflang relationships. Search engines may show the wrong version to each user.",
    },
    fix: {
      es: "Añade hreflang recíproco para cada idioma y región, incluye x-default cuando corresponda y revisa que todas las URLs respondan 200.",
      en: "Add reciprocal hreflang for each language and region, include x-default where appropriate, and verify every URL returns 200.",
    },
    lighthouseAuditIds: ["hreflang"],
  },
  {
    id: "set-canonical-url",
    categoryId: "seo",
    severity: "high",
    impact: 7,
    effort: 2,
    title: {
      es: "Define la URL canónica",
      en: "Set the canonical URL",
    },
    description: {
      es: "Varias URLs muestran el mismo contenido sin una canónica clara. Los buscadores reparten señales entre duplicados y pueden indexar la versión equivocada.",
      en: "Multiple URLs show the same content without a clear canonical. Search engines split signals across duplicates and may index the wrong version.",
    },
    fix: {
      es: "Añade una etiqueta canonical absoluta y autorreferente en cada página, y redirige las variantes con parámetros cuando no aporten valor.",
      en: "Add an absolute, self-referencing canonical tag on each page, and redirect parameter variants when they add no value.",
    },
    lighthouseAuditIds: ["canonical"],
  },
  {
    id: "fix-robots-txt",
    categoryId: "seo",
    severity: "high",
    impact: 7,
    effort: 2,
    title: {
      es: "Corrige robots.txt",
      en: "Fix robots.txt",
    },
    description: {
      es: "robots.txt tiene errores o bloquea recursos que el buscador necesita para renderizar la página. Un bloqueo accidental puede ocultar contenido válido.",
      en: "robots.txt has errors or blocks resources search engines need to render the page. An accidental block can hide valid content.",
    },
    fix: {
      es: "Valida la sintaxis, permite CSS y JavaScript necesarios para el renderizado y revisa que no haya reglas que bloqueen la página principal.",
      en: "Validate syntax, allow CSS and JavaScript needed for rendering, and check that no rule blocks the main page.",
    },
    lighthouseAuditIds: ["robots-txt"],
  },
  {
    id: "validate-structured-data",
    categoryId: "seo",
    severity: "medium",
    impact: 5,
    effort: 3,
    title: {
      es: "Valida los datos estructurados",
      en: "Validate structured data",
    },
    description: {
      es: "Los datos estructurados tienen errores o no describen el contenido real. Esto reduce la elegibilidad para resultados enriquecidos.",
      en: "Structured data has errors or does not describe the actual content. This reduces eligibility for rich results.",
    },
    fix: {
      es: "Usa JSON-LD válido, declara el tipo correcto y mantén los campos obligatorios sincronizados con el contenido visible.",
      en: "Use valid JSON-LD, declare the correct type, and keep required fields in sync with visible content.",
    },
    lighthouseAuditIds: ["structured-data"],
  },
  {
    id: "use-descriptive-link-text",
    categoryId: "seo",
    severity: "low",
    impact: 4,
    effort: 2,
    title: {
      es: "Usa textos de enlace descriptivos",
      en: "Use descriptive link text",
    },
    description: {
      es: "Enlaces como “clic aquí” o “más” no explican su destino. Esto empeora la accesibilidad y da menos contexto a los buscadores.",
      en: "Links such as “click here” or “more” do not explain their destination. This hurts accessibility and gives search engines less context.",
    },
    fix: {
      es: "Escribe textos que describan el destino del enlace y evita repetir la misma frase genérica en enlaces con destinos distintos.",
      en: "Write link text that describes the destination and avoid repeating the same generic phrase for links to different destinations.",
    },
    lighthouseAuditIds: ["link-text"],
  },
  {
    id: "configure-mobile-viewport",
    categoryId: "seo",
    severity: "high",
    impact: 8,
    effort: 1,
    title: {
      es: "Configura el viewport móvil",
      en: "Configure the mobile viewport",
    },
    description: {
      es: "La página no declara un viewport adecuado y se muestra como una versión de escritorio reducida. Esto empeora la experiencia móvil y la evaluación de usabilidad.",
      en: "The page does not declare a proper viewport and appears as a shrunken desktop version. This hurts the mobile experience and usability assessment.",
    },
    fix: {
      es: 'Añade <meta name="viewport" content="width=device-width, initial-scale=1"> y evita desactivar el zoom.',
      en: 'Add <meta name="viewport" content="width=device-width, initial-scale=1"> and avoid disabling zoom.',
    },
    lighthouseAuditIds: ["viewport"],
  },
  {
    id: "ensure-page-is-indexable",
    categoryId: "seo",
    severity: "critical",
    impact: 10,
    effort: 2,
    title: {
      es: "Asegura que la página se pueda indexar",
      en: "Ensure the page is indexable",
    },
    description: {
      es: "La página tiene noindex, un bloqueo de rastreo o una redirección que impide indexarla. Todo el contenido y las mejoras quedan fuera de los buscadores.",
      en: "The page has noindex, a crawl block, or a redirect that prevents indexing. All content and improvements stay out of search results.",
    },
    fix: {
      es: "Revisa meta robots, cabeceras X-Robots-Tag y robots.txt; elimina el bloqueo solo si la página debe aparecer en buscadores.",
      en: "Review meta robots, X-Robots-Tag headers, and robots.txt; remove the block only if the page should appear in search results.",
    },
    lighthouseAuditIds: ["is-crawlable"],
  },
  {
    id: "serve-over-https",
    categoryId: "best-practices",
    severity: "critical",
    impact: 10,
    effort: 3,
    title: {
      es: "Sirve el sitio por HTTPS",
      en: "Serve the site over HTTPS",
    },
    description: {
      es: "La página se carga por HTTP o tiene recursos inseguros. Sin HTTPS, el tráfico puede interceptarse y los navegadores muestran advertencias.",
      en: "The page loads over HTTP or has insecure resources. Without HTTPS, traffic can be intercepted and browsers show warnings.",
    },
    fix: {
      es: "Instala un certificado válido, redirige HTTP a HTTPS con 301 y actualiza enlaces internos y recursos a URLs https.",
      en: "Install a valid certificate, redirect HTTP to HTTPS with 301, and update internal links and resources to https URLs.",
    },
    lighthouseAuditIds: ["is-on-https"],
  },
  {
    id: "remove-mixed-content",
    categoryId: "best-practices",
    severity: "high",
    impact: 9,
    effort: 4,
    title: {
      es: "Elimina el contenido mixto",
      en: "Remove mixed content",
    },
    description: {
      es: "Una página HTTPS carga imágenes, scripts o estilos por HTTP. El navegador puede bloquearlos o marcar la página como insegura.",
      en: "An HTTPS page loads images, scripts, or styles over HTTP. The browser may block them or flag the page as insecure.",
    },
    fix: {
      es: "Cambia todas las URLs de recursos a https, actualiza el CMS o las plantillas y revisa los recursos de terceros.",
      en: "Change all resource URLs to https, update the CMS or templates, and review third-party resources.",
    },
    lighthouseAuditIds: ["mixed-content"],
  },
  {
    id: "adopt-content-security-policy",
    categoryId: "best-practices",
    severity: "medium",
    impact: 6,
    effort: 6,
    title: {
      es: "Adopta una Content Security Policy",
      en: "Adopt a Content Security Policy",
    },
    description: {
      es: "La página no limita qué scripts pueden ejecutarse. Una CSP reduce el impacto de un XSS y de scripts inyectados.",
      en: "The page does not limit which scripts can run. A CSP reduces the impact of XSS and injected scripts.",
    },
    fix: {
      es: "Empieza con Content-Security-Policy-Report-Only, define orígenes permitidos y ve endureciendo la política sin romper la app.",
      en: "Start with Content-Security-Policy-Report-Only, define allowed origins, and tighten the policy without breaking the app.",
    },
    lighthouseAuditIds: ["csp-xss"],
  },
  {
    id: "replace-deprecated-apis",
    categoryId: "best-practices",
    severity: "medium",
    impact: 5,
    effort: 4,
    title: {
      es: "Reemplaza APIs obsoletas",
      en: "Replace deprecated APIs",
    },
    description: {
      es: "El sitio usa APIs del navegador que están obsoletas o se eliminarán. Esto puede causar fallos futuros y problemas de compatibilidad.",
      en: "The site uses browser APIs that are deprecated or will be removed. This can cause future breakage and compatibility issues.",
    },
    fix: {
      es: "Identifica el reemplazo recomendado, actualiza la dependencia o el código y añade una prueba que cubra el comportamiento.",
      en: "Identify the recommended replacement, update the dependency or code, and add a test covering the behavior.",
    },
    lighthouseAuditIds: ["deprecations"],
  },
  {
    id: "fix-image-aspect-ratio",
    categoryId: "best-practices",
    severity: "medium",
    impact: 5,
    effort: 2,
    title: {
      es: "Corrige la proporción de las imágenes",
      en: "Fix image aspect ratio",
    },
    description: {
      es: "La imagen se muestra con una proporción distinta a la original y aparece deformada. Esto afecta la calidad visual y la percepción de profesionalismo.",
      en: "The image is displayed with a different ratio than the original and appears distorted. This affects visual quality and perceived professionalism.",
    },
    fix: {
      es: "Ajusta width, height o aspect-ratio para respetar la proporción original, o recorta la imagen desde el origen.",
      en: "Adjust width, height, or aspect-ratio to preserve the original ratio, or crop the image at the source.",
    },
    lighthouseAuditIds: ["image-aspect-ratio"],
  },
  {
    id: "resolve-console-errors",
    categoryId: "best-practices",
    severity: "medium",
    impact: 6,
    effort: 3,
    title: {
      es: "Resuelve los errores de consola",
      en: "Resolve console errors",
    },
    description: {
      es: "La página genera errores o advertencias en la consola. Algunos pueden romper funcionalidades y otros indican problemas de configuración.",
      en: "The page produces console errors or warnings. Some can break functionality and others indicate configuration problems.",
    },
    fix: {
      es: "Reproduce cada error, corrige la causa en lugar de silenciarlo y añade monitorización para detectar regresiones.",
      en: "Reproduce each error, fix the cause instead of silencing it, and add monitoring to catch regressions.",
    },
    lighthouseAuditIds: ["errors-in-console"],
  },
  {
    id: "secure-external-links",
    categoryId: "best-practices",
    severity: "low",
    impact: 3,
    effort: 1,
    title: {
      es: "Protege los enlaces externos",
      en: "Secure external links",
    },
    description: {
      es: 'Los enlaces con target="_blank" no usan rel="noopener". La página de destino podría manipular la ventana original.',
      en: 'Links with target="_blank" do not use rel="noopener". The destination page could manipulate the original window.',
    },
    fix: {
      es: 'Añade rel="noopener noreferrer" a los enlaces externos que abren una pestaña nueva.',
      en: 'Add rel="noopener noreferrer" to external links that open a new tab.',
    },
    lighthouseAuditIds: ["external-anchors-use-rel-noopener"],
  },
  {
    id: "defer-permission-requests",
    categoryId: "best-practices",
    severity: "low",
    impact: 3,
    effort: 2,
    title: {
      es: "Pide permisos solo cuando hagan falta",
      en: "Request permissions only when needed",
    },
    description: {
      es: "La página solicita ubicación o notificaciones al cargar, antes de que el usuario entienda para qué sirven. Esto genera desconfianza y rechazos.",
      en: "The page requests location or notifications on load, before users understand why. This creates distrust and rejections.",
    },
    fix: {
      es: "Pide el permiso después de una acción explícita, explica el beneficio y maneja el rechazo sin bloquear la experiencia.",
      en: "Request permission after an explicit action, explain the benefit, and handle rejection without blocking the experience.",
    },
    lighthouseAuditIds: ["geolocation-on-start", "notification-on-start"],
  },
] as const satisfies readonly Recommendation[];

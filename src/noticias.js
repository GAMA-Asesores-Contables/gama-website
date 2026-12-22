/* ─────────────────────────────────────────────────────────────
   NOTICIAS de GAMA Asesores Contables (avisos y cambios de último momento)

   Fuente única de datos: la leen la app (src/App.jsx) y el generador de
   páginas estáticas (scripts/seo/generate.mjs). Para publicar una noticia:
     1) Agregar un objeto al INICIO del arreglo NEWS (la más nueva primero).
     2) Copiar la imagen a /public/noticias/<slug>.jpg y la tarjeta para
        redes (1200x630) a /public/noticias/og/<slug>.jpg.
     3) Ejecutar `npm run build` (genera /noticias/<slug>/ y /en/news/<slug>/
        y actualiza el sitemap) y hacer commit de todo junto.
   Cuerpo (body): texto = párrafo · "## texto" = subtítulo · arreglo = lista.
   Opcional: en.image / en.og para usar otra imagen en inglés.
   validUntil: último día en que el aviso está vigente (AAAA-MM-DD).
   ───────────────────────────────────────────────────────────── */

export const NEWS = [
  {
    "slug": "tramos-impuesto-renta-2027-costa-rica",
    "date": "2026-12-22",
    "validUntil": "2027-12-31",
    "image": "/noticias/tramos-impuesto-renta-2027-costa-rica.jpg",
    "og": "/noticias/og/tramos-impuesto-renta-2027-costa-rica.jpg",
    "es": {
      "category": "Impuesto sobre la Renta",
      "title": "Hacienda publica los tramos de renta 2027: ajuste de 0,55%",
      "summary": "El Decreto Ejecutivo N.º 46032-H fija los nuevos tramos y créditos fiscales que rigen a partir del 1 de enero de 2027.",
      "body": [
        "El 21 de diciembre de 2026 se publicó en el Alcance N.º 173 a La Gaceta N.º 241 el Decreto Ejecutivo N.º 46032-H, que actualiza en 0,55% los tramos y créditos del impuesto sobre la renta.",
        "## Montos principales para 2027",
        [
          "Salario exento: hasta ₡923.000 mensuales.",
          "Persona física con actividad lucrativa: exenta hasta ₡6.278.000 anuales.",
          "Persona jurídica: escala reducida si la renta bruta no supera ₡119.829.000.",
          "Créditos mensuales: ₡1.720 por hijo y ₡2.600 por cónyuge."
        ],
        "## ¿Qué debe hacer?",
        "Los patronos deben actualizar la planilla antes del primer pago de enero. La declaración del periodo 2026, que vence en marzo de 2027, se calcula todavía con los tramos anteriores.",
        "Las tablas completas, la comparación con 2026 y ejemplos de cálculo están en nuestro blog."
      ],
      "source": {
        "label": "Decreto Ejecutivo N.º 46032-H, Alcance N.º 173 a La Gaceta N.º 241 (21 de diciembre de 2026)",
        "url": "https://www.imprentanacional.go.cr/gaceta/"
      },
      "imageAlt": "Cuadro de tramos del impuesto sobre la renta 2027 en Costa Rica"
    },
    "en": {
      "image": "/noticias/tramos-impuesto-renta-2027-costa-rica-en.jpg",
      "og": "/noticias/og/tramos-impuesto-renta-2027-costa-rica-en.jpg",
      "category": "Income Tax",
      "title": "Costa Rica publishes the 2027 income tax brackets: 0.55% adjustment",
      "summary": "Executive Decree No. 46032-H sets the new brackets and tax credits effective January 1, 2027.",
      "body": [
        "On December 21, 2026, Executive Decree No. 46032-H was published in Supplement No. 173 to La Gaceta No. 241, raising income tax brackets and credits by 0.55%.",
        "## Key amounts for 2027",
        [
          "Exempt salary: up to ₡923,000 per month.",
          "Self-employed individuals: exempt up to ₡6,278,000 per year.",
          "Companies: reduced scale if gross income does not exceed ₡119,829,000.",
          "Monthly credits: ₡1,720 per child and ₡2,600 for a spouse."
        ],
        "## What should you do?",
        "Employers must update payroll before the first January payment. The 2026 return, due in March 2027, still uses the previous brackets.",
        "The full tables, the comparison with 2026 and worked examples are on our blog."
      ],
      "source": {
        "label": "Executive Decree No. 46032-H, Supplement No. 173 to La Gaceta No. 241 (December 21, 2026)",
        "url": "https://www.imprentanacional.go.cr/gaceta/"
      },
      "imageAlt": "Table of Costa Rica's 2027 income tax brackets"
    }
  },
  {
    slug: "ampliacion-plazo-declaraciones-17-nov-2026",
    date: "2026-11-16",
    validUntil: "2026-11-17",
    image: "/noticias/ampliacion-plazo-declaraciones-17-nov-2026.jpg",
    og: "/noticias/og/ampliacion-plazo-declaraciones-17-nov-2026.jpg",
    es: {
      category: "Plazos tributarios",
      title: "Hacienda amplía hasta el 17 de noviembre de 2026 el plazo para presentar declaraciones",
      summary:
        "Por intermitencias en la plataforma TRIBU-CR, la Dirección General de Tributación amplió un día el plazo de las declaraciones informativas y de las autoliquidativas con vencimiento el 16 de noviembre.",
      body: [
        "Mediante la Resolución MH-DGT-RES-0042-2026, emitida el 16 de noviembre de 2026, la Dirección General de Tributación (DGT) del Ministerio de Hacienda amplió hasta el 17 de noviembre de 2026 el plazo para:",
        [
          "Presentar las declaraciones informativas.",
          "Presentar y pagar las declaraciones autoliquidativas con vencimiento al 16 de noviembre de 2026.",
        ],
        "## ¿Por qué se amplió el plazo?",
        "La medida responde a las intermitencias reportadas en la plataforma TRIBU-CR, según informó la propia DGT.",
        "## ¿Qué debe hacer?",
        "Si su declaración o su pago vencía el 16 de noviembre, tiene hasta el 17 de noviembre de 2026 para cumplir. Le recomendamos no esperar al último momento: presente y pague temprano ese día y conserve los comprobantes de presentación y de pago.",
        "Revise el texto de la resolución para confirmar el alcance exacto en su caso particular.",
      ],
      source: {
        label: "Ministerio de Hacienda, Dirección General de Tributación: Resolución MH-DGT-RES-0042-2026 (16 de noviembre de 2026)",
        url: "https://www.hacienda.go.cr/",
      },
      imageAlt: "Aviso del Ministerio de Hacienda: ampliación de plazo para la presentación de declaraciones hasta el 17 de noviembre de 2026",
    },
    en: {
      category: "Tax deadlines",
      title: "Costa Rica's Ministry of Finance extends the filing deadline to November 17, 2026",
      summary:
        "Due to outages on the TRIBU-CR platform, the Tax Authority (DGT) extended by one day the deadline for informative returns and for self-assessed returns originally due on November 16.",
      body: [
        "Through Resolution MH-DGT-RES-0042-2026, issued on November 16, 2026, the Tax Authority (DGT) of Costa Rica's Ministry of Finance extended until November 17, 2026 the deadline for:",
        [
          "Filing informative returns.",
          "Filing and paying self-assessed returns originally due on November 16, 2026.",
        ],
        "## Why was the deadline extended?",
        "The measure responds to the outages reported on the TRIBU-CR platform, as announced by the DGT itself.",
        "## What should you do?",
        "If your return or payment was due on November 16, you have until November 17, 2026 to comply. We recommend not waiting until the last minute: file and pay early that day and keep your filing and payment receipts.",
        "Please review the text of the resolution to confirm its exact scope in your particular case.",
      ],
      source: {
        label: "Ministry of Finance, Tax Authority (DGT): Resolution MH-DGT-RES-0042-2026 (November 16, 2026)",
        url: "https://www.hacienda.go.cr/",
      },
      imageAlt: "Ministry of Finance notice: filing deadline extended until November 17, 2026",
    },
  },
];

export const NEWS_PATHS = {
  es: { hub: "/noticias/", item: (slug) => `/noticias/${slug}/` },
  en: { hub: "/en/news/", item: (slug) => `/en/news/${slug}/` },
};

export const NEWS_LABELS = {
  es: {
    nav: "Noticias",
    label: "Noticias",
    title: "Avisos y Cambios de Último Momento",
    subtitle: "Plazos, resoluciones y novedades tributarias que le afectan, explicadas de forma breve y con su fuente oficial.",
    readMore: "Leer aviso →",
    back: "← Volver a Noticias",
    active: "Vigente",
    expired: "Vencida",
    validUntil: "Vigente hasta el",
    expiredOn: "Plazo vencido el",
    source: "Fuente oficial",
    disclaimer: "Este aviso es informativo y resume lo publicado por la autoridad competente. No sustituye asesoría profesional sobre su caso.",
    ctaTitle: "¿Necesita apoyo con sus declaraciones?",
    ctaBtn: "Consultar por WhatsApp",
    ctaMsg: "Hola GAMA Asesores, leí un aviso en su sitio web y me gustaría consultar.",
    empty: "Por el momento no hay noticias publicadas.",
    allNews: "Ver todas las noticias",
  },
  en: {
    nav: "News",
    label: "News",
    title: "Notices and Last-Minute Changes",
    subtitle: "Deadlines, resolutions and tax updates that affect you, explained briefly and with their official source.",
    readMore: "Read notice →",
    back: "← Back to News",
    active: "Current",
    expired: "Expired",
    validUntil: "Current until",
    expiredOn: "Deadline expired on",
    source: "Official source",
    disclaimer: "This notice is informational and summarizes what the competent authority published. It does not replace professional advice on your case.",
    ctaTitle: "Need help with your tax filings?",
    ctaBtn: "Ask via WhatsApp",
    ctaMsg: "Hello GAMA Advisors, I read a notice on your website and would like to inquire.",
    empty: "There are no published news items at the moment.",
    allNews: "See all news",
  },
};

const MONTHS = {
  es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
};

/* "2026-11-16" → "16 de noviembre de 2026" / "November 16, 2026" (sin depender de la zona horaria) */
export function fmtNewsDate(iso, lang) {
  const [y, m, d] = iso.split("-").map(Number);
  return lang === "es" ? `${d} de ${MONTHS.es[m - 1]} de ${y}` : `${MONTHS.en[m - 1]} ${d}, ${y}`;
}

/* Vigente mientras la fecha local de Costa Rica (UTC-6) no supere validUntil */
export function newsActive(item, now = new Date()) {
  const cr = new Date(now.getTime() - 6 * 3600 * 1000).toISOString().slice(0, 10);
  return cr <= item.validUntil;
}

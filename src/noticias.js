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
    "slug": "impuesto-personas-juridicas-2027-costa-rica",
    "date": "2026-12-29",
    "validUntil": "2027-02-01",
    "image": "/noticias/impuesto-personas-juridicas-2027-costa-rica.jpg",
    "og": "/noticias/og/impuesto-personas-juridicas-2027-costa-rica.jpg",
    "es": {
      "category": "Sociedades",
      "title": "Impuesto a las personas jurídicas 2027: con declaraciones de renta pendientes no podrá pagarlo",
      "summary": "El impuesto vence el lunes 1 de febrero de 2027. Si la sociedad debe declaraciones de renta, Hacienda no le habilita el cobro.",
      "body": [
        "Si la sociedad tiene declaraciones de renta pendientes, Hacienda no le habilita el cobro del impuesto a las personas jurídicas (Ley 9428). Sin poder pagarlo, queda morosa.",
        "## Plazo 2027",
        "El pago se realiza durante los primeros 30 días del año. Como el 31 de enero de 2027 cae domingo, vence el lunes 1 de febrero.",
        "## ¿Cuánto paga su sociedad?",
        [
          "Sociedad inactiva (sin actividad lucrativa): ₡69.330.",
          "Ingresos brutos menores a 120 salarios base: ₡115.550.",
          "De 120 a menos de 280 salarios base: ₡138.660.",
          "280 salarios base o más: ₡231.100."
        ],
        "Están exentas las micro y pequeñas empresas inscritas en el MEIC y los pequeños y medianos productores agropecuarios inscritos en el MAG.",
        "## ¿Qué pasa si no se paga?",
        [
          "Intereses y sanciones.",
          "El Registro Nacional no emite personería ni inscribe documentos de la sociedad.",
          "No puede contratar con el Estado.",
          "Con tres periodos consecutivos sin pagar procede la disolución."
        ],
        "Póngase al día desde ahora. Revisamos su sociedad: WhatsApp 6055-8006."
      ],
      "imageAlt": "Aviso de GAMA sobre el impuesto a las personas jurídicas 2027",
      "source": {
        "label": "Ministerio de Hacienda, comunicado CP-04-2025 (tarifas, exenciones y disolución)",
        "url": "https://www.hacienda.go.cr/docs/CP042025.pdf"
      }
    },
    "en": {
      "image": "/noticias/impuesto-personas-juridicas-2027-costa-rica-en.jpg",
      "og": "/noticias/og/impuesto-personas-juridicas-2027-costa-rica-en.jpg",
      "category": "Companies",
      "title": "Costa Rica Legal Entity Tax 2027: it cannot be paid while income tax returns are outstanding",
      "summary": "The tax is due Monday, February 1, 2027. If a company owes income tax returns, the Tax Authority does not release it for payment.",
      "body": [
        "If a company has income tax returns outstanding, the Tax Authority does not release the Legal Entity Tax (Law 9428) for payment. Unable to pay it, the company falls into arrears.",
        "## 2027 deadline",
        "The tax is paid within the first 30 days of the year. Since January 31, 2027 is a Sunday, it is due on Monday, February 1.",
        "## How much does your company pay?",
        [
          "Inactive company (no business activity): ₡69,330.",
          "Gross income under 120 base salaries: ₡115,550.",
          "120 to under 280 base salaries: ₡138,660.",
          "280 base salaries or more: ₡231,100."
        ],
        "Micro and small companies registered with MEIC and small and medium farmers registered with MAG are exempt.",
        "## What if it is not paid?",
        [
          "Interest and penalties.",
          "The National Registry will not certify legal standing or register the company's documents.",
          "The company cannot contract with the State.",
          "Three consecutive unpaid periods lead to dissolution."
        ],
        "Get up to date now. We can review your company: WhatsApp +506 6055-8006."
      ],
      "imageAlt": "GAMA notice on the 2027 Legal Entity Tax",
      "source": {
        "label": "Ministry of Finance, press release CP-04-2025 (rates, exemptions and dissolution)",
        "url": "https://www.hacienda.go.cr/docs/CP042025.pdf"
      }
    }
  },
  {
    "slug": "registro-sinpe-movil-rut-2027",
    "date": "2026-12-28",
    "validUntil": "2028-01-18",
    "image": "/noticias/registro-sinpe-movil-rut-2027.jpg",
    "og": "/noticias/og/registro-sinpe-movil-rut-2027.jpg",
    "es": {
      "category": "Administración Tributaria",
      "title": "SINPE Móvil en el RUT: rige el 18 de enero de 2027 y los inscritos tienen hasta el 18 de enero de 2028",
      "summary": "Hacienda ya reglamentó el registro en TRIBU-CR de los números SINPE Móvil que se usan para cobrar. Una fe de erratas corrigió el cómputo del plazo de doce meses.",
      "body": [
        "La resolución MH-DGT-RES-0037-2026 definió cómo registrar en el Registro Único Tributario (RUT) los números SINPE Móvil utilizados como medio de pago en una actividad económica.",
        "## Lo esencial",
        [
          "Rige desde el 18 de enero de 2027.",
          "Contribuyentes ya inscritos: hasta el 18 de enero de 2028.",
          "Inscripciones desde el 18 de enero de 2027: el número se registra al inscribirse.",
          "Multa (art. 83 CNPT): 2% de los ingresos brutos, mínimo ₡1.386.600 y máximo ₡46.220.000.",
          "Los números de uso solo personal no se registran. No es un impuesto nuevo."
        ],
        "## ¿Qué debe hacer?",
        "Haga el inventario de los números con los que cobra, separe los personales de los del negocio y concilie esos cobros con sus declaraciones.",
        "Ya lo comprobamos: TRIBU-CR ya incorpora el apartado para el registro.",
        "La actualización del RUT es un servicio con costo adicional: escríbanos y le cotizamos. La explicación completa está en nuestro blog."
      ],
      "imageAlt": "Aviso de GAMA sobre el registro del número SINPE Móvil en el RUT",
      "source": {
        "label": "Resolución MH-DGT-RES-0037-2026, La Gaceta N.º 221 (20 de noviembre de 2026); fe de erratas en La Gaceta N.º 229 (3 de diciembre de 2026)",
        "url": "https://www.imprentanacional.go.cr/pub/2026/11/20/COMP_20_11_2026.pdf"
      }
    },
    "en": {
      "image": "/noticias/registro-sinpe-movil-rut-2027-en.jpg",
      "og": "/noticias/og/registro-sinpe-movil-rut-2027-en.jpg",
      "category": "Tax Administration",
      "title": "Costa Rica: register business SINPE Móvil numbers from January 18, 2027; deadline January 18, 2028",
      "summary": "Hacienda has now regulated how to register in TRIBU-CR the SINPE Móvil numbers used to collect payments. An errata notice corrected the twelve-month deadline.",
      "body": [
        "Resolution MH-DGT-RES-0037-2026 sets how to register in the Single Taxpayer Registry (RUT) the SINPE Móvil numbers used as a payment method in an economic activity.",
        "## The essentials",
        [
          "In force from January 18, 2027.",
          "Already registered taxpayers: until January 18, 2028.",
          "Registrations from January 18, 2027: the number is added at registration.",
          "Penalty (Art. 83, Tax Code): 2% of gross income, minimum ₡1,386,600 and maximum ₡46,220,000.",
          "Strictly personal numbers are not registered. This is not a new tax."
        ],
        "## What should you do?",
        "List the numbers you collect with, separate personal from business lines and reconcile those collections with your tax returns.",
        "We have checked it: TRIBU-CR already shows the registration section.",
        "Updating your RUT is billed separately: ask us for a quote. The full explanation is in our blog."
      ],
      "imageAlt": "GAMA notice on registering SINPE Móvil numbers in the tax registry",
      "source": {
        "label": "Resolution MH-DGT-RES-0037-2026, La Gaceta No. 221 (November 20, 2026); errata notice in La Gaceta No. 229 (December 3, 2026)",
        "url": "https://www.imprentanacional.go.cr/pub/2026/11/20/COMP_20_11_2026.pdf"
      }
    }
  },
  {
    "slug": "buzon-hacendario-2027-costa-rica",
    "date": "2026-12-28",
    "validUntil": "2027-12-31",
    "image": "/noticias/buzon-hacendario-2027-costa-rica.jpg",
    "og": "/noticias/og/buzon-hacendario-2027-costa-rica.jpg",
    "es": {
      "category": "Administración Tributaria",
      "title": "Hacienda notificará por el Buzón Hacendario desde el 1 de enero de 2027",
      "summary": "La Ley N.º 10982 y la resolución MH-DGT-RES-0043-2026 convierten el buzón de TRIBU-CR en el medio de notificación de Tributación. El plazo corre aunque usted no abra el documento.",
      "body": [
        "La Ley N.º 10982 establece el Buzón Hacendario de TRIBU-CR como el medio de notificación de la Administración Tributaria, con las excepciones que la misma norma señala. La Dirección General de Tributación publicó sus lineamientos mediante la resolución MH-DGT-RES-0043-2026.",
        "## Lo esencial",
        [
          "La notificación se tiene por hecha el día hábil siguiente al depósito en el buzón.",
          "El plazo corre desde el día hábil siguiente a la notificación.",
          "La alerta por correo o mensaje de texto es informativa; no es la notificación.",
          "En algunos procedimientos se puede señalar un correo para recibir las notificaciones."
        ],
        "## ¿Qué debe hacer?",
        "Antes del 1 de enero confirme que puede ingresar a la Oficina Virtual y actualice su correo y celular. Revisar el buzón periódicamente es responsabilidad de cada contribuyente.",
        "La explicación completa, con un ejemplo del cómputo de plazos, está en nuestro blog."
      ],
      "source": {
        "label": "Resolución MH-DGT-RES-0043-2026, Alcance N.º 168 a La Gaceta N.º 237 (15 de diciembre de 2026)",
        "url": "https://www.imprentanacional.go.cr/pub/2026/12/15/ALCA168_15_12_2026.pdf"
      },
      "imageAlt": "Aviso de GAMA sobre el Buzón Hacendario de TRIBU-CR, vigente desde el 1 de enero de 2027"
    },
    "en": {
      "image": "/noticias/buzon-hacendario-2027-costa-rica-en.jpg",
      "og": "/noticias/og/buzon-hacendario-2027-costa-rica-en.jpg",
      "category": "Tax Administration",
      "title": "Costa Rica: tax notices move to the TRIBU-CR mailbox on January 1, 2027",
      "summary": "Law No. 10982 and resolution MH-DGT-RES-0043-2026 make the TRIBU-CR mailbox the Tax Administration’s means of notification. Deadlines run even if you never open the document.",
      "body": [
        "Law No. 10982 makes the TRIBU-CR tax mailbox (Buzón Hacendario) the Tax Administration’s means of notification, subject to the exceptions set by law. The General Tax Directorate issued the implementing guidelines in resolution MH-DGT-RES-0043-2026.",
        "## The essentials",
        [
          "You are considered notified on the business day after the document is posted to the mailbox.",
          "Deadlines run from the business day after notification.",
          "The email or text alert is informative only; it is not the notification.",
          "In certain proceedings you may designate an email address for notifications."
        ],
        "## What should you do?",
        "Before January 1, make sure you can log in to the Virtual Office and update your email and mobile number. Checking the mailbox regularly is each taxpayer’s responsibility.",
        "The full explanation, including a worked example of how deadlines are counted, is on our blog."
      ],
      "source": {
        "label": "Resolution MH-DGT-RES-0043-2026, Supplement No. 168 to La Gaceta No. 237 (December 15, 2026)",
        "url": "https://www.imprentanacional.go.cr/pub/2026/12/15/ALCA168_15_12_2026.pdf"
      },
      "imageAlt": "GAMA notice about the TRIBU-CR tax mailbox, effective January 1, 2027"
    }
  },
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

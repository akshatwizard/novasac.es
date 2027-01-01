import type { Metadata } from "next";

/**
 * SEO settings for novasac.es: page titles, meta descriptions, canonical URLs,
 * category headings and structured data (JSON-LD).
 * Titles stay at 60 characters or fewer and descriptions at 155 or fewer.
 */

export const SITE_URL = "https://www.novasac.es";
export const SITE_NAME = "Novasac Packaging";
const OG_IMAGE = "/images/logo/logo.jpg";

export function absUrl(path: string): string {
    if (!path || path === "/") return `${SITE_URL}/`;
    return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageSeo = { title: string; description: string; index?: boolean };

/** Title, description, canonical and Open Graph tags for one page. */
export function pageMetadata(path: string, seo: PageSeo, image?: string | null): Metadata {
    const url = absUrl(path);
    return {
        title: seo.title,
        description: seo.description,
        alternates: { canonical: url },
        openGraph: {
            title: seo.title,
            description: seo.description,
            url,
            siteName: SITE_NAME,
            locale: "es_ES",
            type: "website",
            images: [{ url: image || OG_IMAGE }],
        },
        ...(seo.index === false ? { robots: { index: false, follow: true } } : {}),
    };
}

/** Fixed pages. The key is the URL path. */
export const STATIC_SEO: Record<string, PageSeo & { crumb: string }> = {
    "/": {
        crumb: "Inicio",
        title: "Big bags y sacos FIBC en Valencia | Novasac Packaging",
        description:
            "Big bags (FIBC, sacas a granel) y sacos de PP tejido en Valencia. Gama estándar, a medida e impresos con tu logo. Pide presupuesto a Novasac Packaging.",
    },
    "/about": {
        crumb: "Sobre nosotros",
        title: "Sobre Novasac | Big bags y sacos FIBC en Valencia",
        description:
            "Novasac Packaging distribuye big bags, FIBC y sacos de PP desde Valencia, con más de 40 años de experiencia familiar en embalaje industrial.",
    },
    "/contact": {
        crumb: "Contacto",
        title: "Contacto | Big bags y FIBC en Valencia | Novasac",
        description:
            "Contacta con Novasac Packaging en Valencia y pide presupuesto de big bags, FIBC y sacos. Tel. +34 628 188 044 · laura.sanjuan@novasac.es.",
    },
    "/preguntas-frecuentes": {
        crumb: "Preguntas frecuentes",
        title: "Preguntas frecuentes sobre big bags y FIBC | Novasac",
        description:
            "Resolvemos tus dudas sobre big bags, FIBC, sacas a granel y sacos: tipos, capacidades, medidas, impresión y reciclaje. Novasac, Valencia.",
    },
    "/company-information": {
        crumb: "Información de la empresa",
        title: "Información de la empresa | Novasac Packaging",
        description:
            "Datos legales, horario y ubicación de Novasac Packaging S.L.U.: oficina en C/ Pepe Alba 29, Valencia, y almacén en Ribarroja del Turia.",
    },
    "/custom-made-bags": {
        crumb: "Big bags a medida",
        title: "Big bags a medida impresos con tu logo | Novasac",
        description:
            "Fabricamos big bags a medida: tus dimensiones, colores, sistema de llenado y vaciado y tu logo impreso. Pide presupuesto a Novasac en Valencia.",
    },
    "/industries": {
        crumb: "Sectores",
        title: "Big bags y sacos por sector | Novasac Valencia",
        description:
            "Big bags y sacos para construcción, agricultura y alimentación, industria química, reciclaje y minería. Soluciones de embalaje de Novasac, Valencia.",
    },
    "/novasac-recycling": {
        crumb: "Reciclaje de big bags",
        title: "Reciclaje de big bags y FIBC usados | Novasac Valencia",
        description:
            "¿Tienes big bags o bolsas FIBC usadas? Novasac las recoge y las recicla. Iniciativa de reciclaje de big bags en Valencia.",
    },
    "/recycled-bags": {
        crumb: "Bolsas recicladas",
        title: "Big bags y sacos de PP reciclado | Novasac",
        description:
            "Big bags y sacos con contenido reciclado y trazabilidad certificada por AENOR según la norma UNE-EN 15343. Novasac Packaging, Valencia.",
    },
    "/technical-textiles": {
        crumb: "Textiles técnicos",
        title: "Textiles técnicos de polipropileno | Novasac",
        description:
            "Geotextiles, láminas impermeables, lonas industriales y otros textiles técnicos para industria, agricultura y construcción. Novasac Packaging, Valencia.",
    },
    "/popular-products": {
        crumb: "Productos más solicitados",
        title: "Productos más solicitados | Novasac",
        description: "Los big bags y sacos más solicitados de Novasac Packaging, Valencia.",
        index: false,
    },
    "/privacy": {
        crumb: "Política de privacidad",
        title: "Política de privacidad | Novasac Packaging",
        description: "Cómo trata Novasac Packaging S.L.U. los datos personales de clientes y usuarios de novasac.es.",
    },
    "/terms": {
        crumb: "Términos y condiciones",
        title: "Términos y condiciones | Novasac Packaging",
        description: "Términos y condiciones de uso del sitio web novasac.es de Novasac Packaging S.L.U., Valencia.",
    },
    "/cookies": {
        crumb: "Política de cookies",
        title: "Política de cookies | Novasac Packaging",
        description: "Qué cookies utiliza el sitio web novasac.es de Novasac Packaging S.L.U. y cómo puedes gestionarlas.",
    },
};

export function staticPageMetadata(path: string): Metadata {
    return pageMetadata(path, STATIC_SEO[path]);
}

/** Category and bag-type pages. The key is the slug after /category/. */
export const CATEGORY_SEO: Record<string, PageSeo & { h1: string }> = {
    "bolsas-grandes": {
        h1: "Big bags FIBC y sacas a granel",
        title: "Big bags FIBC y sacas a granel en Valencia | Novasac",
        description:
            "Catálogo de big bags FIBC: estándar, con deflectores, homologados UN, de un asa, con asas de túnel, tubulares y de boca cónica. Distribuidor en Valencia.",
    },
    "bolsas-grandes/fibc/tipo-de-bolsa": {
        h1: "Big bags FIBC estándar",
        title: "Big bags FIBC estándar: boca abierta y faldón | Novasac",
        description:
            "Big bags FIBC estándar en Valencia: boca abierta, tapa, faldón o tubo de llenado, fondo plano o de descarga. De 500 a 2.000 kg. Pide presupuesto.",
    },
    "bolsas-grandes/bolsa-con-deflectores/tipo-de-bolsa": {
        h1: "Big bags con deflectores (baffle bags)",
        title: "Big bags con deflectores (baffle bags) | Novasac",
        description:
            "Baffle bags o big bags con deflectores: mantienen la forma cuadrada al llenarse y aprovechan mejor el palé y el espacio. Novasac, Valencia.",
    },
    "bolsas-grandes/bolsa-un/tipo-de-bolsa": {
        h1: "Big bags homologados UN",
        title: "Big bags homologados UN para mercancías | Novasac",
        description:
            "Big bags homologados UN para mercancías peligrosas: tubo de llenado y de descarga, 95 × 95 × 110 cm, PP laminado. Novasac, Valencia.",
    },
    "bolsas-grandes/bolsa-con-asas-de-tunel/tipo-de-bolsa": {
        h1: "Big bags con asas de túnel",
        title: "Big bags con asas de túnel | Novasac Valencia",
        description:
            "Big bags con asas de túnel y tubo de llenado, 90 × 90 × 110 cm, PP tejido circular. Manipulación cómoda con carretilla. Novasac, Valencia.",
    },
    "bolsas-grandes/bolsa-de-un-asa/tipo-de-bolsa": {
        h1: "Big bags de un asa",
        title: "Big bags de un asa para granel | Novasac Valencia",
        description:
            "Big bags de un asa con boca abierta, 60 × 60 × 90 cm, PP tejido circular. Manipulación sencilla con un único punto de elevación. Novasac, Valencia.",
    },
    "bolsas-grandes/bolsa-tubular-circular/tipo-de-bolsa": {
        h1: "Big bags tubulares circulares",
        title: "Big bags tubulares circulares sin costuras | Novasac",
        description:
            "Big bags tubulares circulares con tubo de llenado, 90 × 90 × 120 cm, PP sin costuras laterales. Menos puntos débiles y gran resistencia. Novasac.",
    },
    "bolsas-grandes/bolsa-de-boca-conica/tipo-de-bolsa": {
        h1: "Big bags de boca cónica",
        title: "Big bags de boca cónica con descarga | Novasac",
        description:
            "Big bags con boca cónica y tubo de descarga, 90 × 90 × 110 cm, PP estabilizado contra los rayos UV. Novasac Packaging, Valencia.",
    },
    "bolsos-pequenos": {
        h1: "Sacos pequeños de PP tejido y sacos de malla",
        title: "Sacos de rafia de PP y sacos de malla | Novasac",
        description:
            "Sacos pequeños de polipropileno tejido (de 45 × 75 a 80 × 130 cm) y sacos de malla leno para agricultura, alimentación y construcción. Novasac.",
    },
    "bolsos-pequenos/bolsas-tejidas-de-pp/tipo-de-bolsa": {
        h1: "Sacos de polipropileno tejido (rafia)",
        title: "Sacos de rafia de polipropileno tejido | Novasac",
        description:
            "Sacos de PP tejido con boca abierta y fondo plano, no laminados: 45 × 75, 50 × 80, 55 × 85, 60 × 100 y 80 × 130 cm. Novasac Packaging, Valencia.",
    },
    "bolsos-pequenos/bolsas-leno/tipo-de-bolsa": {
        h1: "Sacos de malla leno",
        title: "Sacos de malla leno con cordón | Novasac Valencia",
        description:
            "Sacos de malla leno de 53 × 82 cm con boca abierta y cordón de cierre: ligeros, resistentes y transpirables, para frutas, hortalizas y leña. Novasac.",
    },
    "bolsas-de-asbesto": {
        h1: "Bolsas y big bags para amianto",
        title: "Bolsas y big bags para amianto | Novasac Valencia",
        description:
            "Sacos de PP tejido y big bags FIBC jumbo y planos (tipo Platten) para la recogida y retirada segura de amianto. Novasac Packaging, Valencia.",
    },
    "bolsas-de-asbesto/sacos-tejidos-de-pp/tipo-de-bolsa": {
        h1: "Sacos para amianto de PP tejido",
        title: "Sacos para amianto de PP tejido | Novasac Valencia",
        description:
            "Sacos de polipropileno tejido para la recogida de residuos de amianto, por ejemplo de 70 × 110 cm con borde superior cosido. Novasac, Valencia.",
    },
    "bolsas-de-asbesto/bolsas-fibc-jumbo/tipo-de-bolsa": {
        h1: "Big bags jumbo para amianto",
        title: "Big bags jumbo para amianto | Novasac Valencia",
        description:
            "Big bags FIBC jumbo para el almacenamiento y transporte de residuos de amianto, por ejemplo de 90 × 90 × 110 cm con fondo plano. Novasac, Valencia.",
    },
    "bolsas-de-asbesto/bolsas-fibc-planas/tipo-de-bolsa": {
        h1: "Big bags planos tipo Platten para amianto",
        title: "Big bags planos tipo Platten para amianto | Novasac",
        description:
            "Big bags FIBC planos tipo Platten de 260 × 125 × 30 y 320 × 125 × 30 cm, de PP recubierto, para placas y paneles de amianto. Novasac, Valencia.",
    },
    "bolsas-de-basura-jardin": {
        h1: "Sacos de jardín y bolsas para residuos",
        title: "Sacos de jardín y bolsas para residuos | Novasac",
        description:
            "Sacos de jardín reutilizables y bolsas desechables para la recogida de restos de poda, hojas, escombros y residuos. Novasac Packaging, Valencia.",
    },
    "bolsas-de-basura-jardin/bolsas-de-jardin-reutilizables-para-recoleccion-de-residuos/tipo-de-bolsa": {
        h1: "Sacos de jardín reutilizables",
        title: "Sacos de jardín reutilizables para residuos | Novasac",
        description:
            "Sacos de jardín reutilizables y resistentes para la recogida de poda, hojas, césped y escombros. Novasac Packaging, Valencia.",
    },
    "bolsas-de-basura-jardin/bolsas-de-basura-desechables-para-recoleccion-de-residuos/tipo-de-bolsa": {
        h1: "Bolsas desechables para recogida de residuos",
        title: "Bolsas desechables para recogida de residuos | Novasac",
        description:
            "Bolsas desechables de PP tejido para la recogida de residuos, escombros y restos de jardín. Novasac Packaging, Valencia.",
    },
};

/** Sector pages under /industries/. */
export const INDUSTRY_SEO: Record<string, PageSeo> = {
    "industria-de-la-construccion": {
        title: "Big bags y sacos para construcción | Novasac Valencia",
        description:
            "Big bags y sacos para escombros, áridos y obras: modelos estándar, para amianto y a medida. Soluciones de embalaje para la construcción en Valencia.",
    },
    "alimentos-y-agricultura": {
        title: "Big bags y sacos para agricultura | Novasac Valencia",
        description:
            "Big bags FIBC, sacos de PP tejido y sacos de malla leno para cereales, piensos, frutas, hortalizas y leña. Novasac Packaging, Valencia.",
    },
    "industria-quimica": {
        title: "Big bags para la industria química | Novasac Valencia",
        description:
            "Big bags FIBC estándar y homologados UN para productos químicos en polvo y granulado, con llenado y vaciado controlados. Novasac Packaging, Valencia.",
    },
    "reciclaje-y-gestion-de-residuos": {
        title: "Big bags para reciclaje y residuos | Novasac Valencia",
        description:
            "Big bags, sacos de jardín y bolsas para residuos, bolsas con contenido reciclado y recogida de big bags usados. Novasac Packaging, Valencia.",
    },
    "mineria-y-minerales": {
        title: "Big bags para minería y minerales | Novasac Valencia",
        description:
            "Big bags FIBC resistentes para minerales, áridos y productos a granel, con capacidades de 500 a 2.000 kg. Novasac Packaging, Valencia.",
    },
};

/** Shortens text to at most `max` characters, at a word boundary. */
export function clip(text: string, max: number): string {
    const clean = text.replace(/\s+/g, " ").trim();
    if (clean.length <= max) return clean;
    const cut = clean.slice(0, max + 1);
    const at = cut.lastIndexOf(" ");
    return (at > max * 0.6 ? cut.slice(0, at) : clean.slice(0, max)).replace(/[\s,.;:·–-]+$/, "");
}

// ---- Product titles ----
const STOP = new Set(["de","del","con","y","e","para","tipo","la","el","los","las","a","en","sin","o","por"])
const SIZE = /\d+(?:[.,]\d+)?\s?[x×]\s?\d+(?:[.,]\d+)?(?:\s?[x×]\s?\d+(?:[.,]\d+)?)?(?:\s?cm)?|\d+\s?-\s?\d+\s?cm/i
function trimEnd(words: string[]) { while (words.length && STOP.has(words[words.length - 1].toLowerCase())) words.pop(); return words }

/** "Head words + size" from a product name, dropping the material at the end ("PP No Laminado", …). */
function headAndSize(n: string): string {
    const m = n.match(SIZE)
    if (!m || m.index === undefined) return n
    return `${n.slice(0, m.index).trim()} ${m[0].replace(/\s?([x×])\s?/g, "$1")}`
}

/** The size in a product name, e.g. "80x130 cm" or "90x90x110"; "" if there is none. */
export function productSize(name: string): string {
    return name.match(SIZE)?.[0].trim() ?? ""
}

/**
 * Product title under 60 characters that keeps the size, so models that differ only by size
 * get different titles, and never ends mid-phrase. Adds " | Novasac" when it fits.
 */
export function productTitleFromName(name: string): string {
    const base = name.replace(/\s+/g, " ").trim()
        .replace(/^Bols[oó]n Big Bag\b/i, "Big Bag")
        .replace(/^Bols[oó]n FIBC\b/i, "FIBC")
        .replace(/^Bols[oó]n con\b/i, "Big Bag con")
        .replace(/\s*\([^)]*\)/g, "")
    const shorter = base
        .replace(/Boquilla de Llenado y Boquilla de Descarga/i, "Boquillas de Llenado y Descarga")
        .replace(/Boquilla Superior y Boquilla de Descarga/i, "Boquillas Superior y de Descarga")
        .replace(/Certificado ONU/i, "ONU")
        .replace(/Deflectores Boquillas/i, "Deflectores y Boquillas")
    const shortest = shorter.replace(/Boquillas (?:Superior y de Descarga|de Llenado y Descarga)/i, "Doble Boquilla")
    for (const v of [base, shorter, shortest].map(headAndSize)) {
        if (v.length <= 50) return `${v} | Novasac`
        if (v.length <= 60) return v
    }
    let words = headAndSize(shortest).split(" ")
    const size = words.length > 1 && SIZE.test(words[words.length - 1]) ? words.pop()! : ""
    words = trimEnd(words)
    while ([...words, size].join(" ").trim().length > 60 && words.length > 1) { words.pop(); words = trimEnd(words) }
    return [...words, size].join(" ").trim()
}

export function stripHtml(html: string | null | undefined): string {
    return (html ?? "")
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/&amp;/g, "&")
        .replace(/\s+/g, " ")
        .trim();
}

/** Admin texts sometimes carry the old "Nova SAC" spelling or the English template. */
export function cleanBackendMeta(text: string | null | undefined): string {
    const t = (text ?? "").replace(/Nova\s?SAC/gi, "Novasac").trim();
    return /^explore and buy/i.test(t) ? "" : t;
}

// Structured data (JSON-LD)

export const ORGANIZATION_JSONLD = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: "NOVASAC PACKAGING S.L.U.",
    url: `${SITE_URL}/`,
    logo: absUrl("/images/logo/logo.png"),
    image: absUrl("/images/logo/logo.jpg"),
    description:
        "Distribución de big bags (FIBC, sacas a granel) y sacos de polipropileno tejido en Valencia y toda España.",
    telephone: "+34 628 188 044",
    email: "laura.sanjuan@novasac.es",
    taxID: "B75357491",
    address: {
        "@type": "PostalAddress",
        streetAddress: "C/ Pepe Alba 29, 3-12",
        postalCode: "46022",
        addressLocality: "Valencia",
        addressRegion: "Comunidad Valenciana",
        addressCountry: "ES",
    },
    contactPoint: [
        { "@type": "ContactPoint", telephone: "+34 628 188 044", contactType: "sales", areaServed: "ES", availableLanguage: ["es", "en"] },
        { "@type": "ContactPoint", telephone: "+34 961 070 274", contactType: "customer service", areaServed: "ES", availableLanguage: ["es"] },
    ],
    openingHoursSpecification: [
        {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:30",
            closes: "17:30",
        },
    ],
    areaServed: [
        { "@type": "City", name: "Valencia" },
        { "@type": "AdministrativeArea", name: "Comunidad Valenciana" },
        { "@type": "Country", name: "España" },
    ],
};

export const WEBSITE_JSONLD = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    inLanguage: "es-ES",
    publisher: { "@id": `${SITE_URL}/#organization` },
};

/** Breadcrumb trail; the first item is always the homepage. */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
    const all = [{ name: "Inicio", path: "/" }, ...items];
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: all.map((item, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: item.name,
            item: absUrl(item.path),
        })),
    };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
    return {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: stripHtml(f.question),
            acceptedAnswer: { "@type": "Answer", text: stripHtml(f.answer) },
        })),
    };
}

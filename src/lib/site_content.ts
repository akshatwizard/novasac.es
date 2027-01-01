/**
 * Spanish texts from Novasac's SEO plan (website texts document, 17 Dec 2026), kept in code.
 *
 * - FAQ_PAGE_FAQS is the plan's FAQ page (/preguntas-frecuentes). The plan's questions on minimum
 *   order quantity and food contact are left out until Novasac confirms those details.
 * - HOME_FAQS is the plan's short homepage FAQ (3 questions), with a link to the FAQ page. Both replace
 *   the FAQ that came from the admin (/home/faq), which had old template answers (courier bags).
 * - CATEGORY_TEXT holds the plan's texts for the bag-type pages that need no confirmation.
 *   `intro` replaces the admin's short text under the H1; `body` and `faqs` are shown after the
 *   product list, above the admin's long text, which stays as it is.
 */

export type FaqItem = { question: string; answer: string };

export const FAQ_PAGE_FAQS: FaqItem[] = [
    {
        question: "¿Qué significa FIBC?",
        answer:
            "<p>FIBC son las siglas en inglés de <em>Flexible Intermediate Bulk Container</em>, es decir, contenedor intermedio flexible para graneles. En español se conoce con varios nombres, como big bag, bolsón, saca o saco a granel.</p>",
    },
    {
        question: "¿Qué tipos de big bags existen?",
        answer:
            '<p>Según el llenado: boca abierta, solapa, faldón o boquilla de llenado. Según la descarga: fondo plano o boquilla de descarga. También hay modelos especiales: con deflectores, homologados UN, de una sola asa, con asas tipo túnel, tubulares circulares y de boca cónica. <a href="/category/bolsas-grandes">Ver todos los big bags</a>.</p>',
    },
    {
        question: "¿Qué capacidad tiene un big bag?",
        answer: "<p>Los big bags FIBC de Novasac tienen capacidades de carga de 500 kg a 2.000 kg, según el modelo.</p>",
    },
    {
        question: "¿Puedo pedir bolsas con impresión personalizada con el logotipo de mi empresa?",
        answer: "<p>Sí. Los big bags se pueden personalizar con impresión en los cuatro lados.</p>",
    },
    {
        question: "¿Fabricáis big bags a medida?",
        answer:
            '<p>Sí. Fabricamos big bags según las medidas, dimensiones y colores que necesites, y con tu logotipo. <a href="/custom-made-bags">Big bags a medida</a>.</p>',
    },
    {
        question: "¿Qué hago con mis big bags usados?",
        answer:
            '<p>Novasac tiene una iniciativa de recogida y reciclaje de big bags FIBC usados. <a href="/novasac-recycling">Consulta cómo enviarlos</a>.</p>',
    },
    {
        question: "¿Qué son las bolsas con contenido reciclado?",
        answer:
            '<p>Son bolsas fabricadas con PP reciclado posconsumo y postindustrial, con trazabilidad certificada por AENOR según la norma UNE-EN 15343. <a href="/recycled-bags">Ver bolsas recicladas</a>.</p>',
    },
    {
        question: "¿Dónde está Novasac?",
        answer:
            "<p>Nuestra oficina está en C/ Pepe Alba 29, 3-12, 46022 Valencia, y el almacén en el Parque Logístico de Valencia, en Ribarroja del Turia.</p>",
    },
];

export const HOME_FAQS: FaqItem[] = [
    {
        question: "¿Qué es un big bag o FIBC?",
        answer:
            "<p>Un big bag, FIBC (<em>Flexible Intermediate Bulk Container</em>) o saca a granel es un contenedor flexible de polipropileno tejido con asas, diseñado para almacenar y transportar materiales a granel como granulados, polvos, áridos o productos agrícolas. En Novasac ofrecemos big bags con capacidades de 500 kg a 2.000 kg.</p>",
    },
    {
        question: "¿Qué tipos de bolsas de embalaje ofrece Novasac?",
        answer:
            '<p>Big bags FIBC con distintos sistemas de llenado y descarga, big bags con deflectores, homologados UN, de una sola asa, con asas tipo túnel, tubulares y de boca cónica; sacos de PP tejido y de malla leno; bolsas para amianto; bolsas de jardín y residuos; y bolsas con contenido reciclado. <a href="/category/bolsas-grandes">Ver los big bags</a>.</p>',
    },
    {
        question: "¿Puedo pedir big bags con impresión personalizada con el logotipo de mi empresa?",
        answer:
            '<p>Sí. Los big bags se pueden personalizar con impresión en las cuatro caras, y fabricamos big bags a medida según tus dimensiones, colores y necesidades. <a href="/custom-made-bags">Big bags a medida</a>.</p>',
    },
];

export type CategoryText = {
    intro: string;
    body: string;
    faqs?: FaqItem[];
};

/** Keyed by the category path after /category/, as in CATEGORY_SEO. */
export const CATEGORY_TEXT: Record<string, CategoryText> = {
    "bolsas-grandes/fibc/tipo-de-bolsa": {
        intro:
            "Los big bags FIBC (Flexible Intermediate Bulk Container), también llamados bolsones o sacas a granel, son contenedores flexibles de polipropileno tejido para manipular, almacenar y transportar con seguridad materiales a granel: polvos, granulados, productos agrícolas y otras mercancías no peligrosas.",
        body: `
<p>En Novasac tenemos 23 modelos estándar que combinan distintos sistemas de llenado (boca abierta, solapa, faldón o boquilla de llenado) y de descarga (fondo plano o boquilla de descarga), en tejido de PP no laminado.</p>
<h2>Opciones de llenado y descarga</h2>
<ul>
<li><strong>Boca abierta:</strong> la parte superior está totalmente abierta, ideal para un llenado rápido con pala o tolva.</li>
<li><strong>Solapa:</strong> una solapa superior que cubre el contenido después del llenado.</li>
<li><strong>Faldón:</strong> un faldón superior que se cierra sobre el producto para protegerlo.</li>
<li><strong>Boquilla de llenado:</strong> una abertura superior tubular para conectar a tolvas o bocas de llenado.</li>
<li><strong>Fondo plano o boquilla de descarga:</strong> fondo cerrado para vaciar cortando, o boquilla inferior para una descarga controlada.</li>
</ul>
<h2>Características</h2>
<ul>
<li>Capacidades de carga de 500 kg a 2.000 kg.</li>
<li>Tejido recubierto o sin recubrir, según el modelo.</li>
<li>Personalización con impresión en los cuatro lados.</li>
</ul>
<p><strong>Modelo de ejemplo:</strong> big bag de boca abierta y fondo plano, 90 × 90 × 90 cm, PP no laminado de 130 g/m², capacidad 1.000 kg, color blanco, 4 asas de 40 cm.</p>
<h2>Aplicaciones</h2>
<p>Industria, agricultura, construcción, reciclaje y logística de materiales a granel no peligrosos.</p>`,
        faqs: [
            {
                question: "¿Qué capacidad tiene un big bag FIBC?",
                answer: "<p>Los big bags FIBC de Novasac tienen capacidades de carga de 500 kg a 2.000 kg, según el modelo.</p>",
            },
            {
                question: "¿Puedo imprimir mi logotipo en un big bag?",
                answer:
                    '<p>Sí, los big bags FIBC se pueden personalizar con impresión en los cuatro lados. <a href="/custom-made-bags">Big bags a medida</a>.</p>',
            },
        ],
    },
    "bolsas-grandes/bolsa-con-deflectores/tipo-de-bolsa": {
        intro:
            "Los big bags con deflectores, conocidos como baffle bags o Q-bags, llevan paneles interiores en las esquinas que ayudan a que la bolsa mantenga una forma más cuadrada al llenarse. Así se aprovecha mejor el espacio en el palé, en el almacén y en el contenedor.",
        body: `
<p><strong>Modelo disponible:</strong> baffle bag con boquilla superior y boquilla de descarga, 105 × 105 × 120 cm, PP laminado.</p>
<h2>Ventajas</h2>
<ul>
<li>Forma más estable y cuadrada durante el llenado, el transporte y el almacenamiento.</li>
<li>Mejor aprovechamiento del espacio de almacenamiento y de carga.</li>
<li>Llenado por la boquilla superior y descarga controlada por la boquilla inferior.</li>
</ul>
<h2>Personalización</h2>
<p>Podemos estudiar otras medidas y la impresión de tu logotipo. <a href="/contact">Consúltanos</a>.</p>`,
        faqs: [
            {
                question: "¿Qué es un baffle bag?",
                answer:
                    "<p>Es un big bag con deflectores interiores que limitan el abombamiento de las paredes, de modo que la bolsa mantiene una forma más cuadrada.</p>",
            },
        ],
    },
    "bolsas-grandes/bolsa-un/tipo-de-bolsa": {
        intro:
            "Los big bags homologados UN son contenedores FIBC diseñados y ensayados para el transporte de determinadas mercancías peligrosas, de acuerdo con la normativa de transporte aplicable.",
        body: `
<p><strong>Modelo disponible:</strong> big bag homologado UN con boquilla de llenado y boquilla de descarga, 95 × 95 × 110 cm, PP laminado.</p>
<h2>Antes de comprar</h2>
<p>Comprueba que el tipo de homologación del big bag corresponde a la mercancía que vas a transportar. Nuestro equipo puede ayudarte a elegir el modelo adecuado: <a href="/contact">contacta con nosotros</a>. Más información para el <a href="/industries/industria-quimica">sector químico</a>.</p>`,
        faqs: [
            {
                question: "¿Para qué sirve un big bag homologado UN?",
                answer:
                    "<p>Para transportar determinadas mercancías peligrosas que requieren envases homologados UN. Consúltanos qué modelo se adapta a tu producto.</p>",
            },
        ],
    },
    "bolsas-grandes/bolsa-con-asas-de-tunel/tipo-de-bolsa": {
        intro:
            "Los big bags con asas tipo túnel tienen asas en forma de túnel que facilitan la entrada de las horquillas de la carretilla elevadora y agilizan la manipulación.",
        body: `
<p><strong>Modelo disponible:</strong> big bag con asas tipo túnel y boquilla superior, 90 × 90 × 110 cm, PP tejido circular.</p>
<h2>Ventajas</h2>
<ul>
<li>Manipulación cómoda con carretilla elevadora.</li>
<li>Llenado por la boquilla superior.</li>
<li>Tejido circular sin costuras laterales.</li>
</ul>`,
    },
    "bolsas-grandes/bolsa-tubular-circular/tipo-de-bolsa": {
        intro:
            "Los big bags tubulares circulares se fabrican con tejido tubular, sin costuras laterales, lo que reduce los puntos débiles de la bolsa.",
        body: `
<p><strong>Modelo disponible:</strong> big bag tubular circular con boquilla superior, 90 × 90 × 120 cm, PP sin costuras.</p>
<h2>Ventajas</h2>
<ul>
<li>Sin costuras laterales.</li>
<li>Llenado por la boquilla superior.</li>
</ul>`,
    },
    "bolsas-grandes/bolsa-de-boca-conica/tipo-de-bolsa": {
        intro:
            "Los big bags de boca cónica tienen la parte superior en forma de cono, lo que facilita el llenado y ayuda a cerrar la bolsa.",
        body: `
<p><strong>Modelo disponible:</strong> big bag de boca cónica con boquilla de descarga, 90 × 90 × 110 cm, PP estabilizado contra los rayos UV.</p>
<h2>Ventajas</h2>
<ul>
<li>Llenado fácil por la abertura cónica.</li>
<li>Descarga por la boquilla inferior.</li>
<li>Tejido estabilizado contra los rayos UV.</li>
</ul>
<p>Si necesitas otras medidas, consulta nuestros <a href="/custom-made-bags">big bags a medida</a>.</p>`,
    },
    "bolsos-pequenos": {
        intro:
            "Además de big bags, Novasac suministra sacos pequeños de polipropileno tejido y sacos de malla leno para envasar, almacenar y transportar productos agrícolas y alimentarios, áridos y otros materiales.",
        body: `
<h2>Sacos de PP tejido</h2>
<p>Boca abierta y fondo plano, sin laminar. Medidas disponibles: 45 × 75 cm, 50 × 80 cm, 55 × 85 cm, 60 × 100 cm y 80 × 130 cm. <a href="/category/bolsos-pequenos/bolsas-tejidas-de-pp/tipo-de-bolsa">Ver sacos de PP tejido</a>.</p>
<h2>Sacos de malla leno</h2>
<p>Sacos ligeros, resistentes y transpirables, de 53 × 82 cm, con boca abierta y cordón de cierre. Se usan habitualmente para fruta, verdura y leña. <a href="/category/bolsos-pequenos/bolsas-leno/tipo-de-bolsa">Ver sacos de malla leno</a>.</p>
<p>Más información para el sector de <a href="/industries/alimentos-y-agricultura">alimentación y agricultura</a>.</p>`,
    },
};

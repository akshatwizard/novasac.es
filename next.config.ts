import type { NextConfig } from "next";

/** [old path, new path] — see redirects() below. */
const OLD_ADDRESSES: [string, string][] = [
  // Previous website (WordPress)
  ["/modelos", "/category/bolsas-grandes"],
  ["/big-bags", "/category/bolsas-grandes"],
  ["/big-bags-2", "/category/bolsas-grandes"],
  ["/caracteristicas-big-bags", "/category/bolsas-grandes"],
  ["/big-bags-transpiracion", "/category/bolsas-grandes"],
  ["/big-bag-camisa-valvula-descarga", "/category/bolsas-grandes/fibc/tipo-de-bolsa"],
  ["/big-bags-boca-plana-valvula-salida", "/category/bolsas-grandes/fibc/tipo-de-bolsa"],
  ["/quienes-somos-2", "/about"],
  ["/contacto", "/contact"],
  ["/terminos-y-condiciones", "/terms"],
  // Early English addresses of this site
  ["/category/big-bags", "/category/bolsas-grandes"],
  ["/industries/construction-industry", "/industries/industria-de-la-construccion"],
  ["/industries/mining-and-minerals", "/industries/mineria-y-minerales"],
  ["/industries/recycling-and-waste-management", "/industries/reciclaje-y-gestion-de-residuos"],
  ["/products/big-bag-skirt-discharge-spout-90x90x120-non-laminated-pp/baffle-bag", "/category/bolsas-grandes/bolsa-con-deflectores/tipo-de-bolsa"],
  ["/products/leno-small-bag-53x82cm-open-top-with-drawstring-non-laminated-pp/pp-woven-bags", "/category/bolsos-pequenos/bolsas-leno/tipo-de-bolsa"],
];

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "admin.novasac.es",
      },
      {
        protocol: "https",
        hostname: "novasac.es",
      },
    ],
  },
  async redirects() {
    return [
      // The footer / homepage cards used to link to this slug, but the page lives at
      // /industries/alimentos-y-agricultura. Keep any link that was already crawled or shared working.
      {
        source: "/industries/sector-de-alimentos-y-agricultura",
        destination: "/industries/alimentos-y-agricultura",
        permanent: true,
      },
      // Addresses still in Google (Search Console, Dec 2026) that no longer exist: pages of Novasac's
      // previous website and early English addresses of this one. Each goes to its closest current page.
      // (Next.js first removes the old addresses' trailing slash, then applies these.)
      ...OLD_ADDRESSES.map(([source, destination]) => ({ source, destination, permanent: true })),
      // There is no blog index yet (the posts are in English and hidden from search). Until the
      // Spanish guides exist, /blog goes to the homepage; temporary, so /blog can become a real page later.
      { source: "/blog", destination: "/", permanent: false },
      // Old links from the company information page; the legal pages live at /privacy and /terms.
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/terms-and-conditions", destination: "/terms", permanent: true },
    ];
  },
};


export default nextConfig;

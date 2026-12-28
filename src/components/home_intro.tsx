import Link from 'next/link'
import { ArrowRight, MapPin } from 'lucide-react'
import Section from './ui/section'
import Wrapper from './ui/wrapper'

/**
 * Homepage opening: the page H1 and the product range, each linking to its category.
 * These are plain server-rendered links, so search engines reach the catalogue from the homepage.
 */
const RANGE: { title: string; text: string; href: string; types?: { label: string; href: string }[] }[] = [
    {
        title: 'Big bags FIBC',
        text: 'Boca abierta, con tapa, faldón o tubo de llenado; fondo plano o tubo de descarga. De 500 a 2.000 kg.',
        href: '/category/bolsas-grandes',
        types: [
            { label: 'FIBC estándar', href: '/category/bolsas-grandes/fibc/tipo-de-bolsa' },
            { label: 'Con deflectores', href: '/category/bolsas-grandes/bolsa-con-deflectores/tipo-de-bolsa' },
            { label: 'Homologados UN', href: '/category/bolsas-grandes/bolsa-un/tipo-de-bolsa' },
            { label: 'De un asa', href: '/category/bolsas-grandes/bolsa-de-un-asa/tipo-de-bolsa' },
            { label: 'Asas de túnel', href: '/category/bolsas-grandes/bolsa-con-asas-de-tunel/tipo-de-bolsa' },
            { label: 'Tubulares', href: '/category/bolsas-grandes/bolsa-tubular-circular/tipo-de-bolsa' },
            { label: 'Boca cónica', href: '/category/bolsas-grandes/bolsa-de-boca-conica/tipo-de-bolsa' },
        ],
    },
    {
        title: 'Sacos de PP tejido y de malla',
        text: 'Sacos pequeños de polipropileno tejido y sacos de malla leno para agricultura, alimentación y materiales de construcción.',
        href: '/category/bolsos-pequenos',
    },
    {
        title: 'Bolsas y big bags para amianto',
        text: 'Sacos de PP tejido y big bags FIBC jumbo y planos tipo Platten para la retirada segura de amianto.',
        href: '/category/bolsas-de-asbesto',
    },
    {
        title: 'Sacos de jardín y residuos',
        text: 'Bolsas reutilizables y desechables para la recogida de poda, hojas, escombros y residuos.',
        href: '/category/bolsas-de-basura-jardin',
    },
    {
        title: 'Bolsas con contenido reciclado',
        text: 'Big bags y sacos con trazabilidad certificada por AENOR según la norma UNE-EN 15343.',
        href: '/recycled-bags',
    },
    {
        title: 'Big bags a medida e impresos',
        text: 'Tus dimensiones, colores, sistema de llenado y vaciado y tu logo impreso en las cuatro caras.',
        href: '/custom-made-bags',
    },
]

export default function HomeIntro() {
    return (
        <Section>
            <Wrapper>
                <div className="flex flex-col gap-5">
                    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-primary-700">
                        <span className="size-1.5 rounded-full bg-primary-500" />
                        Distribuidor de big bags en Valencia
                    </span>
                    <h1 className="lg:text-5xl md:text-4xl text-3xl font-light leading-tight text-zinc-900">
                        Big bags (FIBC) y sacos industriales <em className="text-primary-500">en Valencia</em>
                    </h1>
                    <p className="max-w-3xl text-pretty text-zinc-600 md:text-lg text-base">
                        Novasac Packaging distribuye big bags (también llamados FIBC o sacas a granel) y sacos de
                        polipropileno tejido desde Valencia a empresas de toda España. Ofrecemos una gama estándar,
                        big bags fabricados a medida con tus dimensiones, colores y logo, y una línea de bolsas con
                        contenido reciclado.
                    </p>
                </div>

                <h2 className="mt-10 mb-5 text-xl md:text-2xl font-semibold text-zinc-900">
                    Nuestra gama de big bags y sacos
                </h2>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {RANGE.map((item) => (
                        <div
                            key={item.href}
                            className="group relative flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-5 transition-all hover:border-primary-300 hover:shadow-lg"
                        >
                            <h3 className="text-lg font-semibold text-zinc-900">
                                <Link href={item.href} className="after:absolute after:inset-0 group-hover:text-primary-600">
                                    {item.title}
                                </Link>
                            </h3>
                            <p className="text-sm leading-relaxed text-zinc-600">{item.text}</p>
                            {item.types && (
                                <ul className="relative z-10 flex flex-wrap gap-1.5">
                                    {item.types.map((t) => (
                                        <li key={t.href}>
                                            <Link
                                                href={t.href}
                                                className="inline-block rounded-full border border-primary-200 bg-primary-50 px-2.5 py-1 text-xs font-medium text-primary-700 hover:bg-primary-100"
                                            >
                                                {t.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            )}
                            <span className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary-600">
                                Ver gama <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                            </span>
                        </div>
                    ))}
                </div>

                <div className="mt-8 flex items-start gap-3 rounded-2xl bg-zinc-50 p-5 text-sm leading-relaxed text-zinc-600">
                    <MapPin size={20} className="mt-0.5 shrink-0 text-primary-500" />
                    <p>
                        <strong className="text-zinc-800">Big bags en Valencia y en toda España.</strong> Nuestra oficina
                        está en la calle Pepe Alba 29, 46022 Valencia, y nuestro almacén en el Parque Logístico de
                        Valencia, en Ribarroja del Turia. Atendemos a empresas de Valencia, su área metropolitana, la
                        Comunidad Valenciana y el resto de España.{' '}
                        <Link href="/contact" className="font-semibold text-primary-600 hover:underline">
                            Pide presupuesto
                        </Link>{' '}
                        por teléfono, WhatsApp o correo electrónico.
                    </p>
                </div>
            </Wrapper>
        </Section>
    )
}

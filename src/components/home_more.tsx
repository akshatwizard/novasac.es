import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import Section from './ui/section'
import Wrapper from './ui/wrapper'
import { industries } from '@/constant/industries_data'

/**
 * Homepage texts from Novasac's SEO plan (website texts document, section 2.1): custom-made big bags,
 * sectors served and why choose Novasac. Added as text next to the existing designed sections.
 */
const SECTOR_NAMES: Record<string, string> = {
    'industria-de-la-construccion': 'la construcción',
    'alimentos-y-agricultura': 'la alimentación y la agricultura',
    'industria-quimica': 'la industria química',
    'reciclaje-y-gestion-de-residuos': 'el reciclaje y la gestión de residuos',
    'mineria-y-minerales': 'la minería y los minerales',
}

const REASONS: { title: string; text: string }[] = [
    { title: 'Experiencia', text: 'más de 40 años de experiencia familiar en embalaje industrial, con raíces en Valsac.' },
    {
        title: 'Asesoramiento',
        text: 'te ayudamos a elegir el tipo de big bag, la capacidad y el sistema de llenado y descarga adecuados para tu producto.',
    },
    {
        title: 'Sostenibilidad',
        text: 'bolsas con contenido reciclado y una iniciativa de recogida y reciclaje de big bags FIBC usados.',
    },
    { title: 'Proximidad', text: 'oficina en Valencia y almacén en el Parque Logístico de Valencia (Ribarroja del Turia).' },
]

export default function HomeMore() {
    const sectors = industries.filter((i) => SECTOR_NAMES[i.slug])

    return (
        <Section>
            <Wrapper>
                <div className="grid gap-6 lg:grid-cols-3">
                    <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-6">
                        <h2 className="text-xl font-semibold text-zinc-900">Big bags a medida e impresos</h2>
                        <p className="text-sm leading-relaxed text-zinc-600">
                            Si tu producto necesita otras dimensiones, otro sistema de llenado o descarga o tu propia
                            imagen, fabricamos big bags a medida. Puedes indicarnos el ancho, el alto y el fondo, el color
                            del tejido y la impresión de tu logotipo en las cuatro caras. Envíanos tu solicitud y te
                            prepararemos un presupuesto.
                        </p>
                        <Link
                            href="/custom-made-bags"
                            className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:underline"
                        >
                            Big bags a medida <ArrowRight size={15} />
                        </Link>
                    </div>

                    <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-6">
                        <h2 className="text-xl font-semibold text-zinc-900">Sectores a los que servimos</h2>
                        <p className="text-sm leading-relaxed text-zinc-600">
                            Trabajamos con empresas de{' '}
                            {sectors.map((s, i) => (
                                <span key={s.slug}>
                                    <Link href={`/industries/${s.slug}`} className="font-medium text-primary-600 hover:underline">
                                        {SECTOR_NAMES[s.slug]}
                                    </Link>
                                    {i < sectors.length - 2 ? ', ' : i === sectors.length - 2 ? ' y ' : '.'}
                                </span>
                            ))}
                        </p>
                        <Link
                            href="/industries"
                            className="mt-auto inline-flex items-center gap-1 text-sm font-semibold text-primary-600 hover:underline"
                        >
                            Ver sectores <ArrowRight size={15} />
                        </Link>
                    </div>

                    <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200 bg-white p-6">
                        <h2 className="text-xl font-semibold text-zinc-900">Por qué elegir Novasac</h2>
                        <ul className="flex flex-col gap-2.5">
                            {REASONS.map((r) => (
                                <li key={r.title} className="flex gap-2 text-sm leading-relaxed text-zinc-600">
                                    <Check size={16} className="mt-0.5 shrink-0 text-primary-500" />
                                    <span>
                                        <strong className="text-zinc-800">{r.title}:</strong> {r.text}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </Wrapper>
        </Section>
    )
}

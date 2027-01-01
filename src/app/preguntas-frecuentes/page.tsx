import Link from 'next/link'
import Faq from '@/components/faq'
import JsonLd from '@/components/json_ld'
import { FAQ_PAGE_FAQS } from '@/lib/site_content'
import { breadcrumbJsonLd, faqJsonLd, staticPageMetadata, STATIC_SEO } from '@/lib/seo'

export const metadata = staticPageMetadata('/preguntas-frecuentes')

// The plan's FAQ page. Its questions on minimum order quantity and food contact are added
// to FAQ_PAGE_FAQS once Novasac confirms them.
export default function PreguntasFrecuentes() {
    return (
        <main>
            <JsonLd data={breadcrumbJsonLd([{ name: STATIC_SEO['/preguntas-frecuentes'].crumb, path: '/preguntas-frecuentes' }])} />
            <JsonLd data={faqJsonLd(FAQ_PAGE_FAQS)} />
            <Faq
                faqs={FAQ_PAGE_FAQS}
                asPage
                title="Preguntas frecuentes sobre big bags, FIBC y sacos"
                intro={
                    <>
                        Aquí respondemos a las preguntas más habituales sobre nuestros big bags y sacos. Si no
                        encuentras tu respuesta,{' '}
                        <Link href="/contact" className="font-semibold text-primary-600 hover:underline">
                            contacta con nosotros
                        </Link>
                        .
                    </>
                }
                moreHref="/contact"
                moreLabel="Pide presupuesto"
            />
        </main>
    )
}

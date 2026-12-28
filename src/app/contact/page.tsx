import ContactUs from '@/components/contact'
import JsonLd from '@/components/json_ld'
import { breadcrumbJsonLd, staticPageMetadata, STATIC_SEO } from '@/lib/seo'

export const metadata = staticPageMetadata('/contact')

export default function page() {
    return (
        <>
            <JsonLd data={breadcrumbJsonLd([{ name: STATIC_SEO['/contact'].crumb, path: '/contact' }])} />
            <ContactUs asPage />
        </>
    )
}

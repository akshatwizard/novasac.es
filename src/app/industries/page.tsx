import Industry from '@/components/industry'
import JsonLd from '@/components/json_ld'
import { breadcrumbJsonLd, staticPageMetadata, STATIC_SEO } from '@/lib/seo'

export const metadata = staticPageMetadata('/industries')

export default function page() {
    return (
        <>
            <JsonLd data={breadcrumbJsonLd([{ name: STATIC_SEO['/industries'].crumb, path: '/industries' }])} />
            <Industry asPage />
        </>
    )
}

import JsonLd from '@/components/json_ld'
import { breadcrumbJsonLd, staticPageMetadata, STATIC_SEO } from '@/lib/seo'

export const metadata = staticPageMetadata('/cookies')

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <JsonLd data={breadcrumbJsonLd([{ name: STATIC_SEO['/cookies'].crumb, path: '/cookies' }])} />
            {children}
        </>
    )
}

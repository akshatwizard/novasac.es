import JsonLd from '@/components/json_ld'
import { breadcrumbJsonLd, staticPageMetadata, STATIC_SEO } from '@/lib/seo'

export const metadata = staticPageMetadata('/popular-products')

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <JsonLd data={breadcrumbJsonLd([{ name: STATIC_SEO['/popular-products'].crumb, path: '/popular-products' }])} />
            {children}
        </>
    )
}

import JsonLd from '@/components/json_ld'
import { breadcrumbJsonLd, staticPageMetadata, STATIC_SEO } from '@/lib/seo'

export const metadata = staticPageMetadata('/privacy')

export default function Layout({ children }: { children: React.ReactNode }) {
    return (
        <>
            <JsonLd data={breadcrumbJsonLd([{ name: STATIC_SEO['/privacy'].crumb, path: '/privacy' }])} />
            {children}
        </>
    )
}

import Section from '@/components/ui/section'
import Wrapper from '@/components/ui/wrapper'
import { fetchProductDetail, productKeys } from '@/hooks/fetch_product'
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query'
import { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import ProductDetailClient from './product_page'
import JsonLd from '@/components/json_ld'
import { breadcrumbJsonLd, clip, cleanBackendMeta, pageMetadata, productSize, productTitleFromName, stripHtml } from '@/lib/seo'
import type { ProductDetails } from '@/types/single_product.types'
import { productTypeCrumb, productTypeSlugs } from '@/lib/product_crumb'

/** Size or type values shown on the page, e.g. "90x90x110 cm". */
function attributeText(p: ProductDetails): string {
    return (p.attributes ?? [])
        .flatMap((a) => (a.values ?? []).map((v) => v.attribute_value?.name))
        .filter(Boolean)
        .join(', ')
}

/** Title under 60 characters: the admin's meta title if set, else the product name shortened with its size kept. */
function productTitle(p: ProductDetails): string {
    const admin = cleanBackendMeta(p.meta_title)
    if (admin && admin !== p.title) return clip(admin, 60)
    return productTitleFromName(p.title)
}

/** Description under 155 characters: the admin's, else the short description, else built from the product data. */
/**
 * Several products share one admin description (e.g. the small PP sacks in different sizes). When a
 * description does not mention the product's size, the short product name goes first so it is unique.
 */
function withProductName(p: ProductDetails, description: string): string {
    const size = productSize(p.title)
    const flat = (x: string) => x.replace(/\s+/g, '').toLowerCase()
    if (!size || flat(description).includes(flat(size))) return description
    const name = productTitleFromName(p.title).replace(/ \| Novasac$/, '')
    return `${name}. ${description}`
}

function productDescription(p: ProductDetails): string {
    const admin = cleanBackendMeta(p.meta_description)
    if (admin) return clip(withProductName(p, admin), 155)
    const tail = ' Pide presupuesto a Novasac Packaging, Valencia.'
    const short = stripHtml(p.product_short_description)
    if (short.length > 40) return clip(withProductName(p, short), 155 - tail.length) + '.' + tail
    const attrs = attributeText(p)
    const base = `${p.title}${p.category ? ` · ${p.category.title}` : ''}${attrs ? ` · ${attrs}` : ''}.`
    // clip() drops the final full stop, so add it back before the quote line.
    return clip(base, 155 - tail.length - 1) + '.' + tail
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
    const { slug } = await params
    try {
        const res = await fetchProductDetail(slug)
        const p = res.data.product_details
        return pageMetadata(`/products/${slug.join('/')}`, {
            title: productTitle(p),
            description: productDescription(p),
        }, p.image_larges?.[0]?.image_large ?? p.image_thumbs?.[0]?.image_thumb)
    } catch {
        return { title: 'Producto | Novasac' }
    }
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string[] }> }) {
    const { slug } = await params
    const queryClient = new QueryClient()

    await queryClient.prefetchQuery({
        queryKey: productKeys.detail(slug),
        queryFn: () => fetchProductDetail(slug),
    })

    const data = queryClient.getQueryData<Awaited<ReturnType<typeof fetchProductDetail>>>(
        productKeys.detail(slug)
    )

    if (!data?.success) notFound()

    const p = data.data.product_details

    // The API opens a product under any bag type in the address, so old wrong links (e.g. a flat-bottom
    // FIBC under /bolsa-de-boca-conica) made duplicate pages. Send them to the product's own type.
    const ownTypes = productTypeSlugs(p)
    if (ownTypes.length && !ownTypes.includes(slug[1])) permanentRedirect(`/products/${slug[0]}/${ownTypes[0]}`)

    const typeCrumb = productTypeCrumb(p, data.data.attributes_value_name?.slug ?? slug[1], data.data.attributes_value_name?.title)
    const crumbs = [
        ...(p.category ? [{ name: p.category.title, path: `/category/${p.category.slug}` }] : []),
        ...(typeCrumb ? [typeCrumb] : []),
        { name: p.title, path: `/products/${slug.join('/')}` },
    ]

    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            <JsonLd data={breadcrumbJsonLd(crumbs)} />
            <Section>
                <Wrapper>
                    <ProductDetailClient
                        slug={slug}
                        initialData={data}
                    />
                </Wrapper>
            </Section>
        </HydrationBoundary>
    )
}

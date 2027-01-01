import type { ProductDetails } from '@/types/single_product.types'

/** The bag-type page the product belongs to, e.g. /category/bolsas-grandes/bolsa-un/tipo-de-bolsa. */
export function productTypeCrumb(p: ProductDetails, typeSlug: string | undefined, typeName: string | undefined) {
    if (!p.category || !typeSlug) return null
    for (const a of p.attributes ?? []) {
        const v = (a.values ?? []).find((x) => x.attribute_value?.slug === typeSlug)
        if (v) return { name: typeName || v.attribute_value.name, path: `/category/${p.category.slug}/${typeSlug}/${a.attribute.slug}` }
    }
    return null
}

/** The product's own bag types (values of its "tipo-de-bolsa" attribute), e.g. ["fibc"]. */
export function productTypeSlugs(p: ProductDetails): string[] {
    const a = (p.attributes ?? []).find((x) => x.attribute?.slug === 'tipo-de-bolsa')
    return (a?.values ?? []).map((v) => v.attribute_value?.slug).filter((s): s is string => Boolean(s))
}

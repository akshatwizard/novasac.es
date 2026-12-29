import CatalogClient from '@/components/catalog_client'
import Section from '@/components/ui/section'
import Wrapper from '@/components/ui/wrapper'
import { catalogKeys, fetchCatalog } from '@/hooks/catalog'
import { CatalogApiResponse } from '@/types/catalog.types'
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query'
import { Metadata } from 'next'
import Link from 'next/link'
import JsonLd from '@/components/json_ld'
import { breadcrumbJsonLd, CATEGORY_SEO, clip, cleanBackendMeta, faqJsonLd, pageMetadata } from '@/lib/seo'
import { CATEGORY_TEXT } from '@/lib/site_content'

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
    const { slug } = await params

    const path = `/category/${slug.join('/')}`
    // Spanish texts written for search (src/lib/seo.ts); other categories fall back to the admin's meta.
    const seo = CATEGORY_SEO[slug.join('/')]
    if (seo) return pageMetadata(path, seo)

    try {
        const res: CatalogApiResponse = await fetchCatalog({ slug, page: 1 })
        const { meta, category, attribute_value } = res.data
        const name = attribute_value?.name ?? category?.title ?? 'Catálogo'
        return pageMetadata(path, {
            title: clip(cleanBackendMeta(meta.title) || `${name} | Novasac`, 60),
            description: clip(
                cleanBackendMeta(meta.description) ||
                    `${name}: big bags y sacos de polipropileno de Novasac Packaging en Valencia. Pide presupuesto sin compromiso.`,
                155
            ),
        })
    } catch {
        return pageMetadata(path, { title: 'Catálogo de big bags y sacos | Novasac', description: 'Catálogo de big bags FIBC y sacos de polipropileno de Novasac Packaging en Valencia.' })
    }
}

export default async function ProductsLists({ params }: { params: Promise<{ slug: string[] }> }) {
    const { slug } = await params

    const queryClient = new QueryClient()
    const activeFilters = {}

    await queryClient.prefetchInfiniteQuery({
        queryKey: catalogKeys.list(slug, activeFilters),
        queryFn: ({ pageParam = 1 }) => fetchCatalog({ slug, page: pageParam as number, filters: activeFilters }),
        getNextPageParam: (lastPage: CatalogApiResponse) => {
            const { pagination } = lastPage.data
            return pagination.has_next_page ? pagination.current_page + 1 : undefined
        },
        initialPageParam: 1,
    })

    const cachedData = queryClient.getQueryData<{ pages: CatalogApiResponse[] }>(catalogKeys.list(slug, activeFilters))

    const firstPage = cachedData?.pages?.[0]?.data

    const initialFilters = firstPage?.product_filters ?? []
    const initialProducts = firstPage?.products ?? []
    const initialTotalProducts = firstPage?.pagination.total_products ?? 0
    const attribute_value = firstPage?.attribute_value?.slug ?? firstPage?.products[0].attributes_value_slug

    const pageTitle = firstPage?.attribute_value ? `${firstPage?.attribute_value?.name}` : firstPage?.category.title
    const pageH1 = CATEGORY_SEO[slug.join('/')]?.h1 ?? pageTitle
    const categorySlug = firstPage?.category?.slug ?? slug[0]
    const crumbs = [
        ...(firstPage?.category ? [{ name: firstPage.category.title, path: `/category/${categorySlug}` }] : []),
        ...(firstPage?.attribute_value ? [{ name: firstPage.attribute_value.name, path: `/category/${slug.join('/')}` }] : []),
    ]

    // Texts from the SEO plan (src/lib/site_content.ts) replace the admin's short text where they exist.
    const planText = CATEGORY_TEXT[slug.join('/')]
    const shortContent = planText ? `<p>${planText.intro}</p>` : firstPage?.primary_category?.short_content
    const longContent = firstPage?.primary_category?.long_content

    return (
        <HydrationBoundary state={dehydrate(queryClient)}>
            {crumbs.length > 0 && <JsonLd data={breadcrumbJsonLd(crumbs)} />}
            {planText?.faqs?.length ? <JsonLd data={faqJsonLd(planText.faqs)} /> : null}
            <Section className='relative bg-black overflow-hidden'>
                <div
                    className="absolute inset-0 opacity-[0.04]"
                    style={{
                        backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
                        backgroundSize: "40px 40px",
                    }}
                />

                <div
                    className="absolute inset-0"
                    style={{
                        backgroundImage:
                            "radial-gradient(ellipse 60% 80% at 15% 60%, rgba(255,89,3,0.18) 0%, transparent 70%), radial-gradient(ellipse 50% 60% at 85% 10%, rgba(255,113,10,0.12) 0%, transparent 65%)",
                    }}
                />

                {/* Bottom fade into page */}
                <div className="absolute bottom-0 left-0 right-0 h-32 bg-linear-to-t from-black/60 to-transparent" />
                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-primary-500/70 to-transparent" />

                <Wrapper>
                    <div>
                        <nav className="text-xs text-stone-300 tracking-wide mb-3 flex items-center gap-1.5">
                            <Link href="/" className="hover:text-white">Inicio</Link>
                            <span>/</span>
                            {firstPage?.attribute_value ? (
                                <Link href={`/category/${categorySlug}`} className="hover:text-white">{firstPage?.category.title}</Link>
                            ) : (
                                <span>{firstPage?.category.title}</span>
                            )}
                            {firstPage?.attribute_value && (
                                <>
                                    <span>/</span>
                                    <span className="text-stone-500">{firstPage.attribute_value.name}</span>
                                </>
                            )}
                        </nav>

                        <h1 className="font-serif text-3xl md:text-4xl text-stone-200 tracking-tight">
                            {pageH1}
                        </h1>

                        {firstPage && (
                            <div className="mt-4 shrink-0 inline-flex items-center gap-2 border border-stone-700/60 bg-stone-900/60 backdrop-blur-sm rounded-full px-4 py-2 self-start sm:self-auto">
                                <span className="w-1.5 h-1.5 rounded-full bg-primary-400 animate-pulse" />
                                <span className="text-xs text-stone-300 tracking-wide whitespace-nowrap">
                                    {firstPage.pagination.total_products} productos
                                </span>
                            </div>
                        )}

                        {shortContent && (
                            <div className="mt-6 relative">
                                {/* Decorative left border accent */}
                                <div className="absolute left-0 top-0 bottom-0 w-0.75 rounded-full bg-linear-to-b from-primary-400 via-primary-300 to-primary-100" />
                                <div className="pl-5">
                                    <div
                                        className="text-sm md:text-[15px] leading-relaxed text-stone-300 font-light [&>p]:m-0"
                                        dangerouslySetInnerHTML={{ __html: shortContent.replace(/<(\/?)h1\b/gi, '<$1h2') }}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </Wrapper>
            </Section>

            <Section>
                <Wrapper>
                    <CatalogClient
                        slug={slug}
                        initialFilters={initialFilters}
                        initialProducts={initialProducts}
                        initialTotalProducts={initialTotalProducts}
                        attributeValue={attribute_value!}
                    />

                    {planText && (
                        <div className="mt-16 mb-10 relative bg-stone-50 border border-stone-200 rounded-2xl px-7 py-8 md:px-12 md:py-10">
                            <div className="ws-prose">
                                <div dangerouslySetInnerHTML={{ __html: planText.body }} />
                                {planText.faqs?.length ? (
                                    <>
                                        <h2>Preguntas frecuentes</h2>
                                        {planText.faqs.map((f) => (
                                            <div key={f.question}>
                                                <h3>{f.question}</h3>
                                                <div dangerouslySetInnerHTML={{ __html: f.answer }} />
                                            </div>
                                        ))}
                                    </>
                                ) : null}
                                <p>
                                    <strong>¿Necesitas un presupuesto?</strong> Llámanos al{' '}
                                    <a href="tel:+34628188044">+34 628 188 044</a> o escríbenos desde la{' '}
                                    <Link href="/contact">página de contacto</Link>.
                                </p>
                            </div>
                        </div>
                    )}

                    {longContent && (
                        <div className="mt-20 mb-10">
                            {/* Divider with label */}
                            <div className="flex items-center gap-4 mb-8">
                                <div className="h-px flex-1 bg-stone-200" />
                                <span className="text-[10px] uppercase tracking-[0.2em] text-stone-400 font-medium whitespace-nowrap">
                                    Sobre {pageTitle}
                                </span>
                                <div className="h-px flex-1 bg-stone-200" />
                            </div>

                            {/* Content card */}
                            <div className="relative bg-stone-50 border border-stone-200 rounded-2xl px-7 py-8 md:px-12 md:py-10 overflow-hidden">
                                {/* Decorative corner grain texture via box-shadow */}
                                <div className="absolute top-0 right-0 w-48 h-48 rounded-bl-full opacity-15 bg-primary-500 pointer-events-none" />
                                <div className="absolute bottom-0 left-0 w-32 h-32 rounded-tr-full opacity-15 bg-primary-500 pointer-events-none" />

                                {/* Prose content */}
                                <div
                                    className="ws-prose"
                                    dangerouslySetInnerHTML={{ __html: longContent.replace(/<(\/?)h1\b/gi, '<$1h2') }}
                                />
                            </div>
                        </div>
                    )}
                </Wrapper>
            </Section>
        </HydrationBoundary>
    )
}

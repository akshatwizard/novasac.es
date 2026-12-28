import IndustryDetailPage from "@/components/industry_detail";
import { industryDetails } from "@/constant/industries_data";
import { notFound } from "next/navigation";
import JsonLd from "@/components/json_ld";
import { breadcrumbJsonLd, INDUSTRY_SEO, pageMetadata } from "@/lib/seo";

interface Props {
    params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
    return industryDetails.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: Props) {
    const { slug } = await params
    const industry = industryDetails.find((i) => i.slug === slug);
    if (!industry) return {};
    return pageMetadata(`/industries/${slug}`, INDUSTRY_SEO[slug] ?? {
        title: `Big bags para ${industry.label} | Novasac`,
        description: `Big bags y sacos para ${industry.label.toLowerCase()}. Novasac Packaging, Valencia.`,
    });
}

export default async function Page({ params }: Props) {
    const { slug } = await params
    const industry = industryDetails.find((i) => i.slug === slug);
    if (!industry) notFound();

    return (
        <>
            <JsonLd data={breadcrumbJsonLd([
                { name: "Sectores", path: "/industries" },
                { name: industry.label, path: `/industries/${slug}` },
            ])} />
            <IndustryDetailPage slug={slug} />
        </>
    );
}
import Link from "next/link";
import Image from "next/image";
import Section from "./ui/section";
import Wrapper from "./ui/wrapper";
import { Heading, SubHeading } from "./ui/headings";
import { industries } from "@/constant/industries_data";
import { ArrowUpRight } from "lucide-react";
/** Sector cards; `asPage` makes the heading the page H1 (on /industries). */
export default function Industry({ asPage = false }: { asPage?: boolean }) {
    return (
        <Section className="bg-primary-100">
            <Wrapper>
                <div className="text-center flex flex-col gap-2">
                    <Heading as={asPage ? "h1" : "h2"} className="text-primary-500">{asPage ? "Big bags y sacos por sector" : "Industrias a las que Servimos"}</Heading>
                    <SubHeading className="text-primary-400">
                        Ofrecemos soluciones de embalaje fiables en múltiples industrias.
                    </SubHeading>
                </div>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {industries.map((item, index) => {
                        const Icon = item.icon;
                        return (
                            <Link
                                key={index}
                                href={`/industries/${item.slug}`}
                                className="group relative overflow-hidden rounded-2xl border border-zinc-200 hover:border-primary-300 hover:shadow-xl transition-all duration-500 min-h-64 flex flex-col justify-end bg-white"
                            >
                                {/* ── Background image ── */}
                                <Image
                                    src={item.image}
                                    alt={item.title}
                                    fill
                                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105 group-hover:opacity-70"
                                />
                                {/* ── Gradient: top open, bottom white so content is readable ── */}
                                {/* <div className="absolute h-10 inset-x-0 bottom-0 left-0 bg-linear-to-t from-black/80 to-black/50 pointer-events-none" /> */}
                                <div className="relative z-10 p-6 flex flex-col gap-2 h-full justify-between">
                                    {/* Icon badge */}
                                    <div className="w-11 h-11 flex items-center justify-center rounded-xl bg-white border border-zinc-200 text-primary-500 shadow-sm group-hover:bg-primary-500 group-hover:border-primary-500 group-hover:text-white group-hover:shadow-md transition-all duration-300">
                                        <Icon size={22} />
                                    </div>
                                    <div className="space-y-1.5">
                                        <div className="flex items-start justify-between gap-2">
                                            <h3 className="text-base font-semibold text-white leading-snug">
                                                {item.title}
                                            </h3>
                                        </div>
                                        {/* <p className="text-sm text-zinc-600 leading-tight">
                                            {item.description}
                                        </p> */}
                                    </div>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </Wrapper>
        </Section>
    );
}

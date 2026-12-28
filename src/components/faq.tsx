'use client';
import Section from './ui/section'
import Wrapper from './ui/wrapper'
import { Heading, SubHeading } from './ui/headings'
import { useState } from 'react';
import { ChevronDown, HelpCircle } from "lucide-react";
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { FAQData, FAQResponse } from '@/types/faq.types';


function FAQSkeleton() {
    return (
        <div className="border border-zinc-100 rounded-xl px-6 py-4 animate-pulse space-y-2">
            <div className="h-4 bg-zinc-200 rounded w-3/4" />
            <div className="h-3 bg-zinc-100 rounded w-1/2" />
        </div>
    );
}

function EmptyState({ message }: { message: string }) {
    return (
        <div className="flex flex-col items-center justify-center gap-3 py-16 text-zinc-400">
            <HelpCircle size={40} strokeWidth={1.5} />
            <p className="text-sm">{message}</p>
        </div>
    );
}

function FAQItem({ faq, isOpen, onToggle }: { faq: FAQData; isOpen: boolean; onToggle: () => void; }) {
    return (
        <div className="border border-zinc-200 rounded-xl overflow-hidden">
            <button
                onClick={onToggle}
                aria-expanded={isOpen}
                className="w-full flex items-center justify-between px-6 py-4 text-left"
            >
                <span className="font-medium text-zinc-800 pr-4">
                    {faq.question}
                </span>
                <ChevronDown
                    size={20}
                    className={`shrink-0 transition-transform duration-300 ${isOpen ? "rotate-180 text-primary-500" : "text-zinc-400"
                        }`}
                />
            </button>

            {/* The answer is always in the page (search engines read it); only its height animates. */}
            <div
                className={`grid transition-[grid-template-rows,opacity] duration-350 ease-in-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                aria-hidden={!isOpen}
            >
                <div className="overflow-hidden">
                    <div
                        className="px-6 pb-5 text-sm text-zinc-600 leading-relaxed prose prose-sm max-w-none"
                        dangerouslySetInnerHTML={{ __html: faq.answer }}
                    />
                </div>
            </div>
        </div>
    );
}


export default function Faq({ initialFaqs }: { initialFaqs?: FAQData[] }) {
    const [active, setActive] = useState<number | null>(null);

    const { data, isLoading, error } = useQuery<FAQData[]>({
        queryKey: ['faq'],
        queryFn: async () => {
            const res = await axios.get<FAQResponse>(
                "https://admin.novasac.es/api/home/faq"
            );
            return res.data.data;
        },
        initialData: initialFaqs,
    });

    return (
        <Section id='faq'>
            <Wrapper>
                <div className="w-full flex flex-col gap-2">
                    <Heading>Preguntas Frecuentes</Heading>
                    <SubHeading>
                        Todo lo que necesitas saber sobre nuestras soluciones de embalaje.
                    </SubHeading>
                </div>

                <div className="space-y-4">
                    {isLoading ? (
                        Array.from({ length: 5 }).map((_, i) => (
                            <FAQSkeleton key={i} />
                        ))
                    ) : error ? (
                        <EmptyState message="No se pudieron cargar las preguntas frecuentes. Inténtalo de nuevo más tarde." />
                    ) : !data?.length ? (
                        <EmptyState message="No hay preguntas frecuentes disponibles." />
                    ) : (
                        data.map((faq) => (
                            <FAQItem
                                key={faq.id}
                                faq={faq}
                                isOpen={active === faq.id}
                                onToggle={() =>
                                    setActive(active === faq.id ? null : faq.id)
                                }
                            />
                        ))
                    )}
                </div>
            </Wrapper>
        </Section>
    );
}

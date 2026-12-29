'use client';
import Section from './ui/section'
import Wrapper from './ui/wrapper'
import { Heading, SubHeading } from './ui/headings'
import { useState } from 'react';
import { ChevronDown } from "lucide-react";
import type { FaqItem } from '@/lib/site_content';


function FAQItem({ faq, isOpen, onToggle }: { faq: FaqItem; isOpen: boolean; onToggle: () => void; }) {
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


// The questions come from the SEO plan (src/lib/site_content.ts), not from the admin.
export default function Faq({ faqs }: { faqs: FaqItem[] }) {
    const [active, setActive] = useState<number | null>(null);

    return (
        <Section id='faq'>
            <Wrapper>
                <div className="w-full flex flex-col gap-2">
                    <Heading>Preguntas Frecuentes</Heading>
                    <SubHeading>
                        Todo lo que necesitas saber sobre nuestros big bags y sacos.
                    </SubHeading>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <FAQItem
                            key={faq.question}
                            faq={faq}
                            isOpen={active === i}
                            onToggle={() => setActive(active === i ? null : i)}
                        />
                    ))}
                </div>
            </Wrapper>
        </Section>
    );
}

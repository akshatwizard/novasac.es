'use client'
import Section from './ui/section'
import Wrapper from './ui/wrapper'
import { Heading, SubHeading } from './ui/headings'
import { Mail, Phone, MapPin, Warehouse, Clock } from "lucide-react";
import Link from 'next/link';
import Image from 'next/image';
import { ChangeEvent, FormEvent, useState } from 'react';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';
import toast from 'react-hot-toast';

type ContactDetails = {
    name: string;
    email: string;
    phone: string;
    subject?: string;
    message: string
}

// Optional quote details (SEO plan, contact page). They are added to the message text, so they
// reach Novasac in the existing enquiry email without any change to the backend.
type QuoteDetails = { bagType: string; sizes: string; quantity: string }
const EMPTY_QUOTE: QuoteDetails = { bagType: "", sizes: "", quantity: "" }

const BAG_TYPES = [
    "Big bag FIBC estándar",
    "Big bag con deflectores",
    "Big bag homologado UN",
    "Big bag de una sola asa",
    "Big bag con asas tipo túnel",
    "Big bag tubular circular",
    "Big bag de boca cónica",
    "Big bag a medida",
    "Sacos de PP tejido",
    "Sacos de malla leno",
    "Bolsas para amianto",
    "Bolsas de jardín y residuos",
    "Bolsas con contenido reciclado",
    "No estoy seguro",
]

function messageWithQuote(message: string, q: QuoteDetails): string {
    const lines = [
        q.bagType && `Tipo de bolsa: ${q.bagType}`,
        q.sizes.trim() && `Medidas: ${q.sizes.trim()}`,
        q.quantity.trim() && `Cantidad aproximada: ${q.quantity.trim()}`,
    ].filter(Boolean)
    if (!lines.length) return message
    return `${message.trim()}\n\n— Datos para el presupuesto —\n${lines.join("\n")}`.trim()
}

/** Contact section; `asPage` makes the heading the page H1 (on /contact). */
export default function ContactUs({ asPage = false }: { asPage?: boolean }) {
    const [contactDetails, setContactDetails] = useState<ContactDetails>({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });

    const [quote, setQuote] = useState<QuoteDetails>(EMPTY_QUOTE);

    const handleQuoteChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        setQuote(prev => ({ ...prev, [name]: value }))
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target
        setContactDetails(prevData => ({
            ...prevData,
            [name]: value
        }))
    }

    const { mutate, isPending } = useMutation({
        mutationFn: async () => {
            return (
                await axios.post("https://admin.novasac.es/api/contact-submit", {
                    ...contactDetails,
                    message: messageWithQuote(contactDetails.message, quote),
                })
            )
        },
        onSuccess(value) {
            toast.success(value.data?.message)
            setContactDetails({
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: ""
            })
            setQuote(EMPTY_QUOTE)
        },
        onError(err) {
            toast.error(err.message);
        }
    })

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        mutate()
    }

    return (
        <Section>
            <Wrapper>
                <div className='w-full flex flex-col gap-2'>
                    <Heading as={asPage ? 'h1' : 'h2'}>
                        {asPage ? 'Contacto: pide presupuesto de big bags y sacos FIBC' : 'Contacto'}
                    </Heading>
                    <SubHeading className='max-w-lg'>
                        {asPage
                            ? '¿Necesitas big bags, FIBC o sacos industriales? Dinos qué producto, medidas y cantidad necesitas y te enviaremos un presupuesto.'
                            : '¿Tienes preguntas sobre nuestras soluciones de embalaje? Nuestro equipo está aquí para ayudarte.'}
                    </SubHeading>
                </div>

                <div className="grid lg:grid-cols-2 gap-12">
                    <div className="space-y-8">

                        {/* NOVASAC Logo */}
                        <div>
                            <Image
                                src="/images/logo/logo.jpg"
                                alt="Logotipo de NOVASAC"
                                width={180}
                                height={60}
                                className="object-contain"
                            />
                            <p className="mt-3 text-sm font-semibold text-zinc-700 tracking-wide">
                                NOVASAC PACKAGING S.L.U.
                            </p>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-primary-50 text-primary-500 rounded-lg">
                                <MapPin size={22} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-zinc-800">Oficina</h4>
                                <Link
                                    href="https://maps.google.com/?q=Pepe+Alba+29,+3-12,+46022+Valencia,+Spain"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-zinc-500 text-sm mt-1 hover:text-primary-500"
                                >
                                    Pepe Alba 29, 3-12, 46022 Valencia, España
                                    <br />
                                </Link>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-primary-50 text-primary-500 rounded-lg">
                                <Warehouse size={22} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-zinc-800">Almacén</h4>
                                <p className="text-zinc-500 text-sm mt-1">
                                    Parque Logístico de Valencia, Avda. Puerto de Sagunto 8, 46190 Ribarroja del Turia (Valencia)
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-primary-50 text-primary-500 rounded-lg">
                                <Mail size={22} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-zinc-800">Correo Electrónico</h4>
                                <Link
                                    href={"mailto:laura.sanjuan@novasac.es"}
                                    className="text-zinc-500 text-sm mt-1 hover:text-primary-500">
                                    laura.sanjuan@novasac.es
                                </Link>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-primary-50 text-primary-500 rounded-lg">
                                <Phone size={22} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-zinc-800">Teléfono</h4>
                                <p className="text-zinc-500 text-sm mt-1">
                                    Teléfono / WhatsApp:{' '}
                                    <Link href={"tel:+34628188044"} className="hover:text-primary-500">+34 628 188 044</Link>
                                </p>
                                <p className="text-zinc-500 text-sm">
                                    Fijo:{' '}
                                    <Link href={"tel:+34961070274"} className="hover:text-primary-500">+34 96 107 02 74</Link>
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="p-3 bg-primary-50 text-primary-500 rounded-lg">
                                <Clock size={22} />
                            </div>
                            <div>
                                <h4 className="font-semibold text-zinc-800">Horario</h4>
                                <p className="text-zinc-500 text-sm mt-1">
                                    De lunes a viernes, de 08:30 a 17:30. Cerrado los fines de semana.
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-xl border border-zinc-200 shadow-sm">

                        <form className="space-y-5" onSubmit={handleSubmit}>

                            <div className="grid sm:grid-cols-2 gap-4">
                                <input
                                    name='name'
                                    type="text"
                                    onChange={handleChange}
                                    value={contactDetails.name}
                                    placeholder="Tu Nombre"
                                    className="w-full border border-zinc-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary-500"
                                />
                                <input
                                    type="email"
                                    name='email'
                                    onChange={handleChange}
                                    value={contactDetails.email}
                                    placeholder="Correo Electrónico"
                                    className="w-full border border-zinc-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary-500"
                                />
                            </div>

                            <input
                                type="tel"
                                name='phone'
                                onChange={handleChange}
                                value={contactDetails.phone}
                                placeholder="Número de Teléfono"
                                className="w-full border border-zinc-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary-500"
                            />

                            <input
                                type="text"
                                name='subject'
                                onChange={handleChange}
                                value={contactDetails.subject}
                                placeholder="Asunto"
                                className="w-full border border-zinc-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary-500"
                            />

                            <fieldset className="space-y-3 rounded-lg border border-dashed border-zinc-200 p-4">
                                <legend className="px-1 text-xs font-medium text-zinc-500">
                                    Datos para el presupuesto (opcional)
                                </legend>
                                <select
                                    name='bagType'
                                    aria-label="Tipo de bolsa"
                                    onChange={handleQuoteChange}
                                    value={quote.bagType}
                                    className="w-full border border-zinc-200 rounded-lg px-4 py-3 text-sm bg-white focus:outline-none focus:border-primary-500"
                                >
                                    <option value="">Tipo de bolsa</option>
                                    {BAG_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                                </select>
                                <div className="grid sm:grid-cols-2 gap-3">
                                    <input
                                        type="text"
                                        name='sizes'
                                        aria-label="Medidas"
                                        onChange={handleQuoteChange}
                                        value={quote.sizes}
                                        placeholder="Medidas (p. ej. 90 × 90 × 110 cm)"
                                        className="w-full border border-zinc-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary-500"
                                    />
                                    <input
                                        type="text"
                                        name='quantity'
                                        aria-label="Cantidad aproximada"
                                        onChange={handleQuoteChange}
                                        value={quote.quantity}
                                        placeholder="Cantidad aproximada"
                                        className="w-full border border-zinc-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary-500"
                                    />
                                </div>
                            </fieldset>

                            <textarea
                                rows={5}
                                name='message'
                                onChange={handleChange}
                                value={contactDetails.message}
                                placeholder="Tu Mensaje"
                                className="w-full border border-zinc-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-primary-500"
                            />

                            <button
                                type="submit"
                                disabled={isPending}
                                className="w-full bg-primary-500 text-white py-3 rounded-lg font-medium hover:bg-primary-600 transition-colors flex items-center justify-center"
                            >
                                {isPending ? <div className="w-4 h-4 border-2 border-white border-t-zinc-800 rounded-full animate-spin" /> : "Enviar Mensaje"}
                            </button>
                        </form>
                    </div>
                </div>
            </Wrapper>
        </Section>
    )
}

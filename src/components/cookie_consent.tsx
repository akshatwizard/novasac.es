"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Cookie, X } from "lucide-react";
import { OPEN_SETTINGS_EVENT, readConsent, saveConsent } from "@/lib/consent";

/** Banner texts (Spanish). */
const T = {
    "title": "Usamos cookies",
    "text": "Usamos cookies necesarias para que la web funcione y, solo si lo aceptas, cookies de analítica (Google Analytics) y de publicidad (Facebook Ads) para medir las visitas y mejorar nuestros anuncios. Puedes aceptarlas, rechazarlas o elegir cuáles permites en «Configurar». Más información en la",
    "policy": "Política de cookies",
    "settingsTitle": "Configuración de cookies",
    "necessary": "Necesarias",
    "necessaryDesc": "Imprescindibles para que la web funcione y para recordar tu elección. No se pueden desactivar.",
    "alwaysOn": "Siempre activas",
    "analytics": "Analítica",
    "analyticsDesc": "Nos permiten saber cuántas personas visitan la web y qué páginas consultan (Google Analytics).",
    "ads": "Publicidad",
    "adsDesc": "Permiten medir y personalizar nuestros anuncios en otras plataformas (Facebook Ads, Google).",
    "reject": "Rechazar todas",
    "accept": "Aceptar todas",
    "configure": "Configurar",
    "save": "Guardar mis preferencias",
    "close": "Cerrar"
};

type TawkApi = { hideWidget?: () => void; showWidget?: () => void };

/** Hides a chat bubble (if the site has one) while the banner is open, so it doesn't cover the buttons. */
function setChatHidden(hidden: boolean) {
    const tawk = (window as unknown as { Tawk_API?: TawkApi }).Tawk_API;
    try {
        if (hidden) tawk?.hideWidget?.();
        else tawk?.showWidget?.();
    } catch {
        /* chat not loaded yet */
    }
}

function Toggle({ checked, onChange, disabled, label }: { checked: boolean; onChange?: (v: boolean) => void; disabled?: boolean; label: string }) {
    return (
        <button
            type="button"
            role="switch"
            aria-checked={checked}
            aria-label={label}
            disabled={disabled}
            onClick={() => onChange?.(!checked)}
            className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${checked ? "bg-primary-500" : "bg-zinc-300"} ${disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
        >
            <span className={`inline-block size-5 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-5.5" : "translate-x-0.5"}`} />
        </button>
    );
}

/** Cookie banner: shown until the visitor chooses; reopened from the footer's cookie settings link. */
export default function CookieConsent() {
    const [open, setOpen] = useState(false);
    const [settings, setSettings] = useState(false);
    const [analytics, setAnalytics] = useState(false);
    const [ads, setAds] = useState(false);

    useEffect(() => {
        // Shown shortly after load (not during hydration) when no choice is stored yet.
        const show = setTimeout(() => {
            if (!readConsent()) setOpen(true);
        }, 300);
        const reopen = () => {
            const c = readConsent();
            setAnalytics(c?.analytics ?? false);
            setAds(c?.ads ?? false);
            setSettings(true);
            setOpen(true);
        };
        window.addEventListener(OPEN_SETTINGS_EVENT, reopen);
        return () => {
            clearTimeout(show);
            window.removeEventListener(OPEN_SETTINGS_EVENT, reopen);
        };
    }, []);

    useEffect(() => {
        if (!open) return;
        setChatHidden(true);
        // The chat may load after the banner appears.
        const t = setTimeout(() => setChatHidden(true), 3000);
        return () => clearTimeout(t);
    }, [open]);

    const choose = useCallback((choice: { analytics: boolean; ads: boolean }) => {
        saveConsent(choice);
        setOpen(false);
        setSettings(false);
        setChatHidden(false);
    }, []);

    if (!open) return null;

    return (
        <div
            role="dialog"
            aria-modal="false"
            aria-labelledby="cookie-consent-title"
            className="fixed z-[70] inset-x-2 bottom-[4.5rem] md:inset-x-auto md:bottom-6 md:left-6 md:w-[440px] rounded-2xl border border-zinc-200 bg-white p-5 shadow-2xl"
        >
            <div className="flex items-start gap-3">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full bg-primary-50 text-primary-500">
                    <Cookie size={18} />
                </span>
                <div className="min-w-0 flex-1">
                    <h2 id="cookie-consent-title" className="text-base font-semibold text-zinc-900">
                        {settings ? T.settingsTitle : T.title}
                    </h2>
                    {!settings && (
                        <p className="mt-1.5 text-[13px] leading-relaxed text-zinc-600">
                            {T.text}{" "}
                            <Link href="/cookies" className="font-medium text-primary-600 underline underline-offset-2">
                                {T.policy}
                            </Link>
                            .
                        </p>
                    )}
                </div>
                {settings && (
                    <button
                        type="button"
                        aria-label={T.close}
                        onClick={() => (readConsent() ? (setOpen(false), setSettings(false), setChatHidden(false)) : setSettings(false))}
                        className="-mr-1 -mt-1 rounded-full p-1.5 text-zinc-400 hover:bg-zinc-100 hover:text-zinc-700 cursor-pointer"
                    >
                        <X size={16} />
                    </button>
                )}
            </div>

            {settings && (
                <ul className="mt-4 flex flex-col divide-y divide-zinc-100 rounded-xl border border-zinc-200">
                    {[
                        { key: "necessary", name: T.necessary, desc: T.necessaryDesc, checked: true, disabled: true },
                        { key: "analytics", name: T.analytics, desc: T.analyticsDesc, checked: analytics, onChange: setAnalytics },
                        { key: "ads", name: T.ads, desc: T.adsDesc, checked: ads, onChange: setAds },
                    ].map((row) => (
                        <li key={row.key} className="flex items-start justify-between gap-4 p-3.5">
                            <div>
                                <p className="text-sm font-medium text-zinc-900">
                                    {row.name}
                                    {row.disabled && <span className="ml-2 text-xs font-normal text-zinc-400">{T.alwaysOn}</span>}
                                </p>
                                <p className="mt-0.5 text-xs leading-relaxed text-zinc-500">{row.desc}</p>
                            </div>
                            <Toggle checked={row.checked} disabled={row.disabled} onChange={row.onChange} label={row.name} />
                        </li>
                    ))}
                </ul>
            )}

            {/* Accept and reject are the same size and equally visible (Spanish AEPD guidance). */}
            <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                    type="button"
                    onClick={() => choose({ analytics: false, ads: false })}
                    className="rounded-xl border border-zinc-900 px-4 py-2.5 text-sm font-semibold text-zinc-900 hover:bg-zinc-50 cursor-pointer"
                >
                    {T.reject}
                </button>
                <button
                    type="button"
                    onClick={() => choose({ analytics: true, ads: true })}
                    className="rounded-xl border border-primary-500 bg-primary-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-primary-600 cursor-pointer"
                >
                    {T.accept}
                </button>
            </div>
            <button
                type="button"
                onClick={() => (settings ? choose({ analytics, ads }) : setSettings(true))}
                className="mt-2 w-full rounded-xl px-4 py-2 text-sm font-medium text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 cursor-pointer"
            >
                {settings ? T.save : T.configure}
            </button>
        </div>
    );
}

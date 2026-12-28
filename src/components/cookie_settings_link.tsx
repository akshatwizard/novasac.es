"use client";

import { openCookieSettings } from "@/lib/consent";

/** Reopens the cookie banner's settings, so visitors can change or withdraw consent at any time. */
export default function CookieSettingsLink({ className = "" }: { className?: string }) {
    return (
        <button type="button" onClick={openCookieSettings} className={`cursor-pointer hover:underline ${className}`}>
            Configuración de cookies
        </button>
    );
}

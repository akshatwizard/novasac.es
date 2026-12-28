/**
 * Cookie consent (shared logic). The visitor's choice is kept in the `cookie_consent` cookie
 * (1 year, listed in the cookie policy) and passed to Google Tag Manager through Google
 * consent mode. Before any choice, everything except necessary storage is denied; the defaults
 * are set in the inline script in app/layout.tsx (consentDefaultsScript) before GTM loads.
 */

export const CONSENT_COOKIE = "cookie_consent";
/** Bump when the cookie categories change, so every visitor is asked again. */
export const CONSENT_VERSION = 1;
const MAX_AGE = 60 * 60 * 24 * 365; // 1 year
export const OPEN_SETTINGS_EVENT = "novasac:cookie-settings";

export type Consent = { v: number; analytics: boolean; ads: boolean; date: string };

type Gtag = (...args: unknown[]) => void;
type WindowWithGtag = Window & { gtag?: Gtag; dataLayer?: unknown[] };

export function readConsent(): Consent | null {
    if (typeof document === "undefined") return null;
    const match = document.cookie.match(/(?:^|; )cookie_consent=([^;]*)/);
    if (!match) return null;
    try {
        const c = JSON.parse(decodeURIComponent(match[1])) as Consent;
        return c && c.v === CONSENT_VERSION ? c : null;
    } catch {
        return null;
    }
}

/** Google consent-mode values for a choice. */
export function consentState(c: Pick<Consent, "analytics" | "ads">) {
    const ads = c.ads ? "granted" : "denied";
    return {
        analytics_storage: c.analytics ? "granted" : "denied",
        ad_storage: ads,
        ad_user_data: ads,
        ad_personalization: ads,
    };
}

/** Removes analytics and advertising cookies already set (when consent is withdrawn). */
function deleteTrackingCookies(analytics: boolean, ads: boolean) {
    const host = location.hostname;
    const root = host.split(".").slice(-2).join(".");
    const domains = ["", `; domain=${host}`, `; domain=.${root}`];
    for (const part of document.cookie.split("; ")) {
        const name = part.split("=")[0];
        const isAnalytics = /^(_ga|_gid|_gat)/.test(name);
        const isAds = /^(_fbp|_fbc|_gcl)/.test(name);
        if ((isAnalytics && !analytics) || (isAds && !ads)) {
            for (const d of domains) document.cookie = `${name}=; Max-Age=0; path=/${d}`;
        }
    }
}

export function saveConsent(choice: Pick<Consent, "analytics" | "ads">) {
    const value: Consent = { v: CONSENT_VERSION, analytics: choice.analytics, ads: choice.ads, date: new Date().toISOString() };
    const secure = location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${CONSENT_COOKIE}=${encodeURIComponent(JSON.stringify(value))}; Max-Age=${MAX_AGE}; path=/; SameSite=Lax${secure}`;

    const w = window as WindowWithGtag;
    w.dataLayer = w.dataLayer || [];
    const gtag: Gtag = w.gtag ?? function () {
        // eslint-disable-next-line prefer-rest-params
        w.dataLayer!.push(arguments);
    };
    gtag("consent", "update", consentState(value));
    w.dataLayer.push({ event: "cookie_consent_update", consent_analytics: value.analytics, consent_ads: value.ads });

    deleteTrackingCookies(value.analytics, value.ads);
}

export function openCookieSettings() {
    window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

/**
 * Inline script for app/layout.tsx: sets the consent-mode defaults from the stored choice
 * (denied when there is none), then loads Google Tag Manager. Must run before GTM.
 */
export function consentAndGtmScript(gtmId: string): string {
    return `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
(function(){
  var c = null;
  try {
    var m = document.cookie.match(/(?:^|; )cookie_consent=([^;]*)/);
    if (m) { c = JSON.parse(decodeURIComponent(m[1])); if (!c || c.v !== ${CONSENT_VERSION}) c = null; }
  } catch (e) { c = null; }
  var a = c && c.analytics ? 'granted' : 'denied';
  var d = c && c.ads ? 'granted' : 'denied';
  gtag('consent', 'default', {
    analytics_storage: a, ad_storage: d, ad_user_data: d, ad_personalization: d,
    functionality_storage: 'granted', security_storage: 'granted'
  });
  gtag('set', 'ads_data_redaction', true);
})();
gtag('js', new Date());
(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${gtmId}');`;
}

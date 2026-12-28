import type { Metadata } from "next";
import { Montserrat, Open_Sans } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/lib/smooth_scroll";
import TopBar from "@/components/top_bar";
import Header from "@/components/header/header";
import DesktopHeader from "@/components/header/desktop.header";
import Footer from "@/components/footer";
import Providers from "@/lib/providers";
import { AuthProvider } from "@/context/auth_context";
import { GoogleOAuthProvider } from '@react-oauth/google';
import { Toaster } from "react-hot-toast";
import Script from "next/script";
import CookieConsent from "@/components/cookie_consent";
import { consentAndGtmScript } from "@/lib/consent";
import JsonLd from "@/components/json_ld";
import { getHomeCategories, getMenu } from "@/lib/server_data";
import { ORGANIZATION_JSONLD, SITE_NAME, SITE_URL, STATIC_SEO, WEBSITE_JSONLD } from "@/lib/seo";

const montserrat = Montserrat({
  variable: "--font-montserrate",
  subsets: ["latin"],
  display: "swap",
});

const open_sans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  display: "swap",
});

// Defaults only. Each page sets its own title, description and canonical URL (see src/lib/seo.ts).
// No canonical here: child pages would inherit it and all point at the homepage.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: STATIC_SEO["/"].title,
  description: STATIC_SEO["/"].description,
  applicationName: SITE_NAME,
  openGraph: { siteName: SITE_NAME, locale: "es_ES", type: "website", images: [{ url: "/images/logo/logo.jpg" }] },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Fetched on the server so the menu and footer links are in the HTML (cached for an hour).
  const [menu, homeCategories] = await Promise.all([getMenu(), getHomeCategories()]);

  return (
    <html lang="es">
      <body
        className={`${montserrat.variable} ${open_sans.variable} antialiased`}
      >
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-PJNNFHJW"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        <JsonLd data={[ORGANIZATION_JSONLD, WEBSITE_JSONLD]} />
        <TopBar />
        <GoogleOAuthProvider clientId={process.env.GOOGLE_CLIENT_ID!}>
          <Providers seed={[{ key: ["menu"], data: menu }, { key: ["home_category"], data: homeCategories }]}>
            <AuthProvider>
              <Header />
              <DesktopHeader />
              <SmoothScrollProvider>
                {children}
              </SmoothScrollProvider>
            </AuthProvider>
            <Footer />
          </Providers>
        </GoogleOAuthProvider>
        <Toaster />
        <CookieConsent />
        {/* Google consent mode defaults (from the visitor's stored choice), then Google Tag Manager GTM-PJNNFHJW */}
        <Script id="gtm" strategy="afterInteractive">
          {consentAndGtmScript("GTM-PJNNFHJW")}
        </Script>
        {/* <Script id="crisp" strategy="afterInteractive">
          {`window.$crisp=[];window.CRISP_WEBSITE_ID="bf4c7f16-6457-40f8-af4e-82a2961672f1";(function(){var d = document;var s = d.createElement("script");s.src="https://client.crisp.chat/l.js";s.async=1;d.getElementsByTagName("head")[0].appendChild(s)})()`}
        </Script> */}

        {/* <Script type="text/javascript" strategy="afterInteractive">
          {`var Tawk_API=Tawk_API||{ }, Tawk_LoadStart=new Date();
          (function(){
          var s1=document.createElement("script"),s0=document.getElementsByTagName("script")[0];
          s1.async=true;
          s1.src='https://embed.tawk.to/6a327bb8b319cc1d4d432674/1jraj6is6';
          s1.charset='UTF-8';
          s1.setAttribute('crossorigin','*');
          s0.parentNode.insertBefore(s1,s0);
          })()`}
        </Script> */}
      </body>
    </html>
  );
}

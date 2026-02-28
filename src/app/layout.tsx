import type { Metadata } from "next";
import { Inter, Raleway, Lato } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/toaster";
import { VariantProvider } from "@/components/variant-provider";
import { SettingsLoader } from "@/components/settings-loader";
import { LayoutContent } from "@/components/layout/layout-content";
import RouteChangeTracker from "@/components/RouteChangeTracker";
import { BookAppointmentProvider } from "@/hooks/use-book-appointment";
import { FloatingContactButtons } from "@/components/floating-contact-buttons";
import { getTopbarData } from "@/lib/api";
import { GTM_ID } from "@/lib/config";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const raleway = Raleway({ subsets: ["latin"], variable: "--font-raleway" });
const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
});

export async function generateMetadata(): Promise<Metadata> {
  const topbarData = await getTopbarData();
  const seo = topbarData.data?.seo;

  return {
    title: seo?.title || "ClinicPro+ – Complete Clinic Management Software & Appointment System",
    description: seo?.description || "Streamline your clinic with ClinicPro+ – cloud-based clinic management software for doctors.",
    keywords: seo?.keywords?.join(', ') || "clinic management, appointment system, healthcare software",
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const topbarData = await getTopbarData();
  const schemaMarkup = topbarData.data?.seo?.schemaMarkup;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="google-site-verification" content="y8m180Pr34o0GqEJsYyL-8g5zf2VP1ec3re0bGVWC9o" />
        <meta name="google-site-verification" content="3r1FGgBumudIVRcbqd1c9Z8o-4PDixkNyM1bapAjT4Q" />
        {schemaMarkup && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: schemaMarkup }}
          />
        )}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');`,
          }}
        />
        <style>{`
          .aspect-w-16 { position: relative; padding-bottom: 56.25%; }
          .aspect-w-16 > * { position: absolute; height: 100%; width: 100%; top: 0; right: 0; bottom: 0; left: 0; }
          .aspect-h-9 { }
        `}</style>
      </head>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          inter.variable,
          raleway.variable,
          lato.variable
        )}
      >
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
          }}
        />
        <Script
          src="https://checkout.razorpay.com/v1/checkout.js"
          strategy="lazyOnload"
        />
        <VariantProvider defaultVariant="v4">
          <ThemeProvider
            defaultTheme="system"
            enableSystem
            defaultPalette="default"
          >
            <BookAppointmentProvider>
              <RouteChangeTracker />
              <SettingsLoader>
                <LayoutContent>{children}</LayoutContent>
              </SettingsLoader>
              <FloatingContactButtons />
              <Toaster />
            </BookAppointmentProvider>
          </ThemeProvider>
        </VariantProvider>
      </body>
    </html>
  );
}

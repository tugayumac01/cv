import type { Metadata } from "next";
import { JetBrains_Mono, Sora } from "next/font/google";
import { cloneDefaultSiteConfig } from "@/lib/site-config";
import { getSiteConfig } from "@/lib/site-config-store";
import "./globals.css";

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export async function generateMetadata(): Promise<Metadata> {
  const fallback = cloneDefaultSiteConfig();
  const config = await getSiteConfig().catch(() => fallback);
  const seo = config.seo ?? fallback.seo;

  const metadataBase = (() => {
    try {
      return new URL(seo.siteUrl);
    } catch {
      return new URL(fallback.seo.siteUrl);
    }
  })();

  return {
    metadataBase,
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    openGraph: {
      title: seo.ogTitle,
      description: seo.ogDescription,
      type: "website",
      locale: "en_US",
      url: seo.siteUrl,
      images: [{ url: "/opengraph-image" }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.twitterTitle,
      description: seo.twitterDescription,
      images: ["/opengraph-image"],
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fallback = cloneDefaultSiteConfig();
  const config = await getSiteConfig().catch(() => fallback);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: config.personalInfo.name,
    jobTitle: config.personalInfo.title,
    email: config.personalInfo.email,
    telephone: config.personalInfo.phone,
    address: {
      "@type": "PostalAddress",
      addressCountry: "TR",
    },
    sameAs: [config.personalInfo.github],
  };

  return (
    <html lang="en" className={`${sora.variable} ${jetbrainsMono.variable} scroll-smooth`}>
      <body className="min-h-screen bg-[#050812] text-zinc-100 antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}

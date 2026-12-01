import "./globals.css";
import { getCatalog } from "@/lib/travel-catalog";
import { SiteContentProvider } from "@/components/site/SiteContent";
import { WhatsAppFloatingButton } from "@/components/site/WhatsAppFloatingButton";

export const dynamic = "force-dynamic";

const defaults = {
  metadataBase: new URL("https://kranbstour.com"),
  title: "KranbsTour — Your Dream Tour to Agra, Delhi & Jaipur",
  description:
    "Colourful, private journeys to the Taj Mahal, historic Delhi and royal Jaipur. Explore India's Golden Triangle with KranbsTour.",
  openGraph: {
    title: "KranbsTour — Your Dream Tour to Agra, Delhi & Jaipur",
    description: "Agra, Delhi, Jaipur and Golden Triangle tours, planned around you by KranbsTour.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: "/favicon.png",
  },
};

export async function generateMetadata() {
  const catalog = await getCatalog().catch(() => null);
  const settings = catalog?.settings;
  const title = settings?.seoTitle || defaults.title;
  const description = settings?.seoDescription || defaults.description;
  return {
    ...defaults,
    metadataBase: new URL(process.env.SITE_URL || "https://kranbstour.com"),
    title, description,
    icons: { icon: settings?.favicon || settings?.websiteFavicon || defaults.icons.icon },
    openGraph: { ...defaults.openGraph, title, description, ...(settings?.ogImage && { images: [settings.ogImage] }) },
  };
}

export default async function RootLayout({ children }) {
  const catalog = await getCatalog().catch(() => null);
  const content = { settings: catalog?.settings, menus: catalog?.menus, sections: catalog?.sections };
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <SiteContentProvider content={content}>
          {children}
          <WhatsAppFloatingButton />
        </SiteContentProvider>
      </body>
    </html>
  );
}

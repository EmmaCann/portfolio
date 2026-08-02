import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Emma Cannavò — Full-stack Software Engineer",
  description: "Portfolio di Emma Cannavò, software engineer full-stack specializzata in prodotti web, gestionali e applicazioni AI.",
  keywords: ["Software Engineer", "Full Stack Developer", "Next.js", "React", "Laravel", "Catania"],
  openGraph: {
    title: "Emma Cannavò — Full-stack Software Engineer",
    description: "Software che rende semplice il complesso.",
    type: "website",
    locale: "it_IT",
    images: [{ url: "/og.png", width: 1731, height: 909, alt: "Emma Cannavò — Full-stack Software Engineer" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="it"><body>{children}</body></html>;
}

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title:"Emma Cannavò — Software Engineer", description:"Full-stack software engineer building thoughtful web products and AI experiences.", metadataBase:new URL(process.env.NEXT_PUBLIC_SITE_URL??"http://localhost:3000"), openGraph:{title:"Emma Cannavò — Software Engineer",description:"I build digital systems that feel effortless.",images:[{url:"/og.png",width:1659,height:948,alt:"Emma Cannavò — Software Engineer"}]},twitter:{card:"summary_large_image",images:["/og.png"]} };
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="it"><body>{children}</body></html>}

import { Home } from "@/components/portfolio";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata("it");
export default function ItalianHome() {
  return <Home locale="it" />;
}

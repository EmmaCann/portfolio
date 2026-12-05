import { Home } from "@/components/portfolio";
import { pageMetadata } from "@/lib/site";
export const metadata = pageMetadata("en");
export default function EnglishHome() {
  return <Home locale="en" />;
}

import type { ReactNode } from "react";
import { Document } from "@/components/layout";
export default function ItalianLayout({ children }: { children: ReactNode }) {
  return <Document locale="it">{children}</Document>;
}

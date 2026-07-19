import { domains } from "@/lib/data";

export function generateStaticParams() {
  return domains.map((d) => ({ domain: d.id }));
}

export default function DomainLayout({ children }: { children: React.ReactNode }) {
  return children;
}

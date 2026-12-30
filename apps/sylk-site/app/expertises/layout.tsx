import Link from "next/link";
import { NAV_EXPERTISES } from "@/lib/site";

export default function ExpertisesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <div className="relative z-40 border-b border-white/10 bg-[#0a0a0f] pb-4 pt-24">
        <div className="mx-auto flex max-w-[1400px] items-center justify-center gap-8 overflow-x-auto px-6 text-sm font-medium text-white/60">
          {NAV_EXPERTISES.map((item) => (
            <Link key={item.href} href={item.href} className="whitespace-nowrap transition-colors hover:text-white">
              {item.label}
            </Link>
          ))}
        </div>
      </div>
      {children}
    </div>
  );
}

import Link from "next/link";
import { FileText, Home, Sparkles } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";

const cmsPages = [
  { title: "About", href: "/about", status: "Published" },
  { title: "Custom Jewellery", href: "/custom", status: "Published" },
  { title: "Contact", href: "/contact", status: "Published" },
  { title: "FAQ", href: "/faq", status: "Draft" },
  { title: "Privacy Policy", href: "/privacy", status: "Published" },
  { title: "Terms of Service", href: "/terms", status: "Published" },
];

export default function AdminCmsPage() {
  return (
    <div>
      <PageHeader
        title="CMS"
        description="Manage site pages and content blocks."
      />

      <div className="mb-8 grid gap-4 sm:grid-cols-2">
        <Link
          href="/admin/homepage"
          className="flex items-center gap-4 rounded-sm border border-white/5 bg-charcoal/40 p-6 transition-colors hover:border-gold/20"
        >
          <Home className="size-8 text-gold" />
          <div>
            <p className="font-display text-champagne">Homepage</p>
            <p className="text-xs text-soft-grey">Hero, sections, featured</p>
          </div>
        </Link>
        <Link
          href="/admin/hero-banner"
          className="flex items-center gap-4 rounded-sm border border-white/5 bg-charcoal/40 p-6 transition-colors hover:border-gold/20"
        >
          <Sparkles className="size-8 text-gold" />
          <div>
            <p className="font-display text-champagne">Hero Banner</p>
            <p className="text-xs text-soft-grey">Headline, CTA, imagery</p>
          </div>
        </Link>
      </div>

      <div className="overflow-hidden rounded-sm border border-white/5">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-white/5 bg-charcoal/60">
            <tr>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Page
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                URL
              </th>
              <th className="px-4 py-3 text-[10px] uppercase tracking-wider text-soft-grey">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {cmsPages.map((page) => (
              <tr
                key={page.href}
                className="transition-colors hover:bg-charcoal/30"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <FileText className="size-4 text-gold" />
                    <span className="text-champagne">{page.title}</span>
                  </div>
                </td>
                <td className="px-4 py-3 font-mono text-xs text-soft-grey">
                  {page.href}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`rounded-sm border px-2 py-0.5 text-[10px] uppercase tracking-wider ${
                      page.status === "Published"
                        ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                        : "border-amber-500/30 bg-amber-500/10 text-amber-300"
                    }`}
                  >
                    {page.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { navItems, newsItems, services, site } from "@/lib/content";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white text-slate-800">
      <Container className="grid gap-10 py-16 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr_1.2fr]">
        <div>
          <Link href="/" className="mb-6 flex items-center gap-3">
            <span className="relative block h-12 w-24 overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
              <Image
                src={site.logo}
                alt={site.title}
                fill
                sizes="96px"
                className="object-contain"
                unoptimized
              />
            </span>
            <span>
              <span className="block text-lg font-black tracking-[0.12em] text-slate-800">
                {site.name}
              </span>
              <span className="block text-xs text-slate-500">{site.legalName}</span>
            </span>
          </Link>
          <p className="max-w-sm text-sm leading-7 text-slate-600">{site.tagline}</p>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">
            Navigate
          </h2>
          <ul className="mt-5 space-y-3 text-sm text-slate-600">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition hover:text-[#166534]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">
            Services
          </h2>
          <ul className="mt-5 space-y-3 text-sm text-slate-600">
            {services.map((service) => (
              <li key={service.slug}>
                <Link href={`/services#${service.slug}`} className="transition hover:text-[#166534]">
                  {service.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400">
            Contact
          </h2>
          <div className="mt-5 space-y-3 text-sm leading-7 text-slate-600">
            <p>{site.address}</p>
            <p>Phone: {site.phone}</p>
            <p>Fax: {site.fax}</p>
            <p>Email: {site.email}</p>
          </div>
          <div className="mt-6 border-t border-slate-200 pt-5">
            <h3 className="text-sm font-black text-slate-800">Latest News & Events</h3>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {newsItems.map((item) => (
                <li key={item.slug}>
                  <Link href="/news" className="transition hover:text-[#166534]">
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-slate-200 bg-[#F8FAFC]">
        <Container className="flex flex-col gap-3 py-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright 2015 | All Rights Reserved by {site.name} :: {site.legalName}</p>
          <a href="http://mage-sa.com/webmail" className="transition hover:text-[#166534]">
            Webmail
          </a>
        </Container>
      </div>
    </footer>
  );
}

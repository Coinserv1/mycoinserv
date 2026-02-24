import Link from "next/link";
import { Phone, Mail } from "lucide-react";
import { company } from "@/data/company";
import { categories } from "@/data/categories";
import { products } from "@/data/products";

const siteLinks = [
  { label: "About Us", href: "/about" },
  { label: "Buyer Guide", href: "/start-up" },
  { label: "Parts Resources", href: "/parts-services" },
  { label: "Financing", href: "/financing" },
  { label: "Financial Application", href: "/financing/apply" },
  { label: "Contact Us", href: "/contact" },
];

export function Footer() {
  const availableCategories = categories.filter(
    (cat) => products.filter((p) => p.category === cat.slug).length > 0
  );

  return (
    <footer className="border-t bg-slate-950 text-white/80">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-block">
              <span className="font-serif text-2xl font-bold text-white">
                Coin<span className="text-teal-light">Serv</span>
              </span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-white/60">
              Commercial vending machine sales since 1985. Compare equipment, review financing
              options, and request a quote.
            </p>
            <div className="mt-6 space-y-3">
              <a
                href={`tel:${company.phoneRaw}`}
                className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-teal-light"
              >
                <Phone className="h-4 w-4 shrink-0" />
                {company.phone}
              </a>
              <a
                href={`mailto:${company.email}`}
                className="flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-teal-light"
              >
                <Mail className="h-4 w-4 shrink-0" />
                {company.email}
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Vending Machines
            </h4>
            <ul className="mt-4 space-y-2.5">
              {availableCategories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/vending-machines/${cat.slug}`}
                    className="text-sm text-white/60 transition-colors hover:text-teal-light"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Site Links
            </h4>
            <ul className="mt-4 space-y-2.5">
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-teal-light"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-white">
              Machine Sales
            </h4>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              Tell us your location type, budget, and machine goals. We will recommend the right
              options and send a tailored quote.
            </p>
            <a
              href={`tel:${company.phoneRaw}`}
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-teal px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal-dark"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-white/40">
          &copy; {new Date().getFullYear()} CoinServ. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

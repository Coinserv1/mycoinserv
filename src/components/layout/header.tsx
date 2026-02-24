"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, Phone, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { navigation, type NavItem } from "@/data/navigation";
import { company } from "@/data/company";

function DesktopNavItem({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const isActive =
    item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);

  if (!item.children) {
    return (
      <Link
        href={item.href}
        className={`text-sm font-medium transition-colors hover:text-teal ${
          isActive ? "text-teal" : "text-foreground/80"
        }`}
      >
        {item.label}
      </Link>
    );
  }

  return (
    <div className="relative" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <Link
        href={item.href}
        className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-teal ${
          isActive ? "text-teal" : "text-foreground/80"
        }`}
      >
        {item.label}
        <ChevronDown className="h-3.5 w-3.5" />
      </Link>
      {open && (
        <div className="absolute left-0 top-full z-50 min-w-56 pt-2">
          <div className="rounded-lg border bg-card p-2 shadow-xl">
            {item.children.map((child) => (
              <Link
                key={child.href}
                href={child.href}
                className={`block rounded-md px-3 py-2 text-sm transition-colors hover:bg-muted hover:text-teal ${
                  pathname === child.href ? "text-teal" : "text-foreground/80"
                }`}
              >
                {child.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function MobileNavItem({
  item,
  onClose,
  pathname,
}: {
  item: NavItem;
  onClose: () => void;
  pathname: string;
}) {
  const [open, setOpen] = useState(false);
  const isActive =
    item.href === "/" ? pathname === "/" : pathname === item.href || pathname.startsWith(`${item.href}/`);

  return (
    <div>
      <div className="flex items-center justify-between">
        <Link
          href={item.href}
          onClick={onClose}
          className={`block py-2 text-base font-medium transition-colors hover:text-teal ${
            isActive ? "text-teal" : "text-foreground/90"
          }`}
        >
          {item.label}
        </Link>
        {item.children && (
          <button
            onClick={() => setOpen(!open)}
            className="p-2 text-foreground/60"
            aria-label={`Expand ${item.label}`}
          >
            <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
          </button>
        )}
      </div>
      {open && item.children && (
        <div className="ml-4 border-l border-border pl-4">
          {item.children.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              onClick={onClose}
              className={`block py-1.5 text-sm transition-colors hover:text-teal ${
                pathname === child.href ? "text-teal" : "text-foreground/70"
              }`}
            >
              {child.label}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80">
      <div className="hidden border-b bg-slate-900 text-white sm:block">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 text-xs sm:px-6 lg:px-8">
          <p className="font-medium">
            CoinServ Vending Machine Sales • Nationwide Delivery • Financing Available
          </p>
          <a href={`tel:${company.phoneRaw}`} className="font-semibold text-teal-light hover:text-white">
            Call {company.phone}
          </a>
        </div>
      </div>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          <div className="leading-none">
            <span className="block font-serif text-2xl font-bold tracking-tight text-foreground">
              Coin<span className="text-teal">Serv</span>
            </span>
            <span className="hidden text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground sm:block">
              Vending Machine Sales
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {navigation.map((item) => (
            <DesktopNavItem key={item.href} item={item} pathname={pathname} />
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${company.phoneRaw}`}
            className="hidden items-center gap-2 text-sm font-semibold text-teal sm:flex"
          >
            <Phone className="h-4 w-4" />
            {company.phone}
          </a>
          <Button
            asChild
            size="sm"
            className="hidden bg-teal text-white shadow-sm hover:bg-teal-dark sm:inline-flex"
          >
            <Link href="/contact">Get a Quote</Link>
          </Button>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden">
                {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-80">
              <SheetTitle className="font-serif text-xl">
                Coin<span className="text-teal">Serv</span>
              </SheetTitle>
              <p className="mt-1 text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Vending Machine Sales
              </p>
              <nav className="mt-6 flex flex-col gap-1">
                {navigation.map((item) => (
                  <MobileNavItem
                    key={item.href}
                    item={item}
                    pathname={pathname}
                    onClose={() => setMobileOpen(false)}
                  />
                ))}
              </nav>
              <div className="mt-8 border-t pt-6">
                <a
                  href={`tel:${company.phoneRaw}`}
                  className="flex items-center gap-2 text-base font-semibold text-teal"
                >
                  <Phone className="h-5 w-5" />
                  {company.phone}
                </a>
                <Button asChild className="mt-4 w-full bg-teal text-white hover:bg-teal-dark">
                  <Link href="/contact" onClick={() => setMobileOpen(false)}>
                    Talk to Sales
                  </Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

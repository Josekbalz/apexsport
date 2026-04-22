"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCartStore } from "@/store/cart";
import { cn } from "@/lib/utils";

const links = [
  { href: "/tienda", label: "Tienda" },
  { href: "/blog",   label: "Blog" },
];

export function Navbar() {
  const pathname = usePathname();
  const totalItems = useCartStore((s) => s.totalItems());

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-ink-100">
      <nav className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span
            className="display-font text-3xl tracking-wide leading-none text-ink-900"
            style={{ fontFamily: "var(--font-display)" }}
          >
            APEX<span className="text-brand-600">SPORT</span>
          </span>
        </Link>

        {/* Nav links */}
        <div className="hidden sm:flex items-center gap-1">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "px-4 py-2 rounded-lg text-sm font-medium transition-colors",
                pathname.startsWith(href)
                  ? "bg-ink-100 text-ink-900"
                  : "text-ink-600 hover:text-ink-900 hover:bg-ink-50"
              )}
            >
              {label}
            </Link>
          ))}
        </div>

        {/* Cart */}
        <Link
          href="/carrito"
          className={cn(
            "relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors",
            pathname === "/carrito"
              ? "bg-brand-600 text-white"
              : "border border-ink-200 text-ink-800 hover:bg-ink-50"
          )}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M1 1h2.5l2 8h6.5l1.5-5H4.5" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="7" cy="13" r="1"/>
            <circle cx="11" cy="13" r="1"/>
          </svg>
          <span className="hidden sm:inline">Carrito</span>
          {totalItems > 0 && (
            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-brand-600 text-white text-[10px] font-semibold rounded-full flex items-center justify-center border-2 border-white">
              {totalItems > 9 ? "9+" : totalItems}
            </span>
          )}
        </Link>
      </nav>
    </header>
  );
}

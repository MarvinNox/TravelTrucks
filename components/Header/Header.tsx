"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/catalog", label: "Catalog" },
  ];

  return (
    <header
      className={
        "max-w-auto bg-[var(--inputs)] flex pl-16 py-7 items-center justify-between"
      }
    >
      <Link
        href={"/"}
        className={"text-[var(--main)] text-[20px] font-bold"}
        aria-label="Home"
      >
        Travel<span className={"text-[var(--text)]"}>Trucks</span>
      </Link>
      <nav aria-label="Main Navigation" className="mx-auto">
        <ul className="flex gap-8 text-base text-center font-medium">
          {navItems.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className={`transition-colors ${
                  pathname === item.href
                    ? "text-[var(--button)] hover:text-[var(--button-hover)]"
                    : "text-[var(--main)] hover:text-[var(--gray)]"
                }`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

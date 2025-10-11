'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface HeaderProps {
  className?: string;
}

export default function Header({ className }: HeaderProps) {
  const pathname = usePathname();

  const navItems = [
    { href: '/', label: 'Home' },
    { href: '/campers', label: 'Catalog' },
  ];

  return (
    <header className={`max-w-auto items-center bg-[var(--inputs)] ${className ?? ''}`}>
      <div className="container mx-auto flex justify-between py-7 pl-16">
        <Link href={'/'} className={'text-[20px] font-bold text-[var(--main)]'} aria-label="Home">
          Travel<span className={'text-[var(--text)]'}>Trucks</span>
        </Link>
        <nav aria-label="Main Navigation" className="mx-auto">
          <ul className="flex gap-8 text-center text-base font-medium">
            {navItems.map((item) => (
              <li
                key={item.href}
                className={
                  'transform transition-transform duration-200 hover:scale-102 active:scale-101'
                }
              >
                <Link
                  href={item.href}
                  className={`transition-colors ${
                    pathname === item.href
                      ? 'text-[var(--button)] hover:text-[var(--button-hover)]'
                      : 'text-[var(--main)] hover:text-[var(--gray)]'
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

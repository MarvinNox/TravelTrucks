'use client';
interface FooterProps {
  className?: string;
}

export default function Footer({ className }: FooterProps) {
  return (
    <footer
      className={`max-w-auto flex flex-col items-center justify-between bg-[var(--inputs)] py-7 pl-16 ${
        className ?? ''
      }`}
    >
      <p className="mx-auto text-base text-[14px] font-normal">
        @2025 TravelTrucks Denys Tkachenko:&ensp;
        <a
          href="mailto:sinedtex@gmail.com"
          className={'text-[var(--button)] hover:text-[var(--button-hover)]'}
        >
          sinedtex@gmail.com
        </a>
      </p>
      <p className="mx-auto text-base text-[14px] font-normal">
        Denys Tkachenko:&ensp;
        <a
          href="mailto:sinedtex@gmail.com"
          className={'text-[var(--button)] hover:text-[var(--button-hover)]'}
        >
          sinedtex@gmail.com
        </a>
      </p>
    </footer>
  );
}

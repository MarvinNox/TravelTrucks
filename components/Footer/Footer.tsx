"use client";
interface FooterProps {
  className?: string;
}

export default function Footer({ className }: FooterProps) {
  return (
    <footer
      className={`max-w-auto bg-[var(--inputs)] flex flex-col pl-16 py-7 items-center justify-between ${
        className ?? ""
      }`}
    >
      <p className="mx-auto text-base font-normal text-[14px]">
        @2025 TravelTrucks Denys Tkachenko:&ensp;
        <a
          href="mailto:sinedtex@gmail.com"
          className={"text-[var(--button)] hover:text-[var(--button-hover)]"}
        >
          sinedtex@gmail.com
        </a>
      </p>
      <p className="mx-auto text-base font-normal text-[14px]">
        Denys Tkachenko:&ensp;
        <a
          href="mailto:sinedtex@gmail.com"
          className={"text-[var(--button)] hover:text-[var(--button-hover)]"}
        >
          sinedtex@gmail.com
        </a>
      </p>
    </footer>
  );
}

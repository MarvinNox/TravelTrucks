"use client";
import { usePathname } from "next/navigation";

type Props = {
  children: React.ReactNode;
  sidebar: React.ReactNode;
};

export default function RootLayout({ children, sidebar }: Props) {
  const pathname = usePathname();
  if (pathname?.startsWith("/campers/") && pathname.split("/").length > 2) {
    return (
      <>
        <main className={""}>{children}</main>
      </>
    );
  }
  return (
    <main
      className={
        "container grid grid-cols-[1fr_2fr] mt-12 px-16 gap-16 mx-auto"
      }
    >
      <aside className={""}>{sidebar}</aside>
      <section className={"flex flex-col"}>{children}</section>
    </main>
  );
}

import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Home() {
  return (
    <main className="flex-grow">
      <section
        className={
          "bg-[url('/hero.webp')] bg-cover bg-center h-full flex flex-col justify-center"
        }
      >
        <div className={"container pl-16 mx-auto"}>
          <h1 className={"font-semibold text-5xl text-[var(--inputs)] mb-4"}>
            Campers of your dreams
          </h1>
          <p className={"font-semibold text-2xl text-[var(--inputs)] pb-10"}>
            You can find everything you want in our catalog
          </p>
          <Button asChild variant={"default"} className={"py-4 px-12"}>
            <Link href={"/campers"}>View Now</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}

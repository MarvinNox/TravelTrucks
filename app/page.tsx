import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main>
      <section className={"bg-[url('/hero.webp')] bg-cover bg-center"}>
        <div className={"container py-[260px] pl-16"}>
          <h1 className={"font-semibold text-5xl text-[var(--inputs)] mb-4"}>
            Campers of your dreams
          </h1>
          <p className={"font-semibold text-2xl text-[var(--inputs)] pb-10"}>
            You can find everything you want in our catalog
          </p>
          <Button variant={"default"} className={"py-4 px-12"}>
            View Now
          </Button>
        </div>
      </section>
    </main>
  );
}

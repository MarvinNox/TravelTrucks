import { Spinner } from "@/components/ui/spinner";

export default function Loading() {
  return (
    <section className="container grid grid-rows-1 px-16 mx-auto flex-1">
      <Spinner className="container mx-auto flex-1 size-14 stroke-[var(--button)]" />
    </section>
  );
}

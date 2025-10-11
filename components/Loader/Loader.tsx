import { Spinner } from '@/components/ui/spinner';
export default function Loader() {
  return (
    <section className="container mx-auto grid flex-1 grid-rows-1 px-16">
      <Spinner className="container mx-auto size-14 flex-1 stroke-[var(--button)]" />
    </section>
  );
}

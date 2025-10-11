import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex-grow">
      <section
        className={"flex h-full flex-col justify-center bg-[url('/hero.webp')] bg-cover bg-center"}
      >
        <div className={'container mx-auto pl-16'}>
          <h1 className={'mb-4 text-5xl font-semibold text-[var(--inputs)]'}>
            Campers of your dreams
          </h1>
          <p className={'pb-10 text-2xl font-semibold text-[var(--inputs)]'}>
            You can find everything you want in our catalog
          </p>
          <Button asChild variant={'default'} className={'px-12 py-4'}>
            <Link href={'/campers'}>View Now</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}

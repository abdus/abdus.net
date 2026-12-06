import Link from "next/link";
import Container from "@/components/container";

export default function NotFound() {
  return (
    <main className="flex grow items-center">
      <Container className="py-32 text-center">
        <p className="display mx-auto w-fit -rotate-2 rounded-lg border-2 border-ink bg-pop px-6 text-[110px] leading-none text-[#111] shadow-nb-lg sm:text-[160px]">
          404
        </p>
        <h1 className="mt-12 display text-[32px]">
          This page wandered off.
        </h1>
        <p className="mt-3 text-[17px] text-fg-2">
          It may have moved, or it never existed.
        </p>
        <div className="mt-10 flex justify-center gap-4">
          <Link href="/" className="nb-btn">
            Home
          </Link>
          <Link href="/posts" className="nb-btn bg-pop-pink">
            Writing
          </Link>
        </div>
      </Container>
    </main>
  );
}

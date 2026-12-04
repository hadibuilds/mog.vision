import Link from "next/link";
import Container from "@/components/Container";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main id="main">
      <Container className="max-w-[760px] py-28 text-center sm:py-36">
        <p className="eyebrow text-accent">404</p>
        <h1 className="mt-4 text-headline font-light">Nothing at this angle.</h1>
        <p className="mx-auto mt-4 max-w-md text-lede text-ink-2">The page you were looking for isn&apos;t here.</p>
        <Link href="/" className="mt-8 inline-block text-accent underline underline-offset-4">
          Back to the home page
        </Link>
      </Container>
    </main>
  );
}

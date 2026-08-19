import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";

export default function NotFound() {
  return (
    <Container className="py-24 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-primary">404</p>
      <h1 className="mt-4 font-display text-4xl text-ink">This page is not here.</h1>
      <p className="mx-auto mt-4 max-w-md text-ink-secondary">
        The link may be from the previous website. Try the homepage, or go to our work.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Button href="/">Home</Button>
        <Button href="/projects" variant="outline">
          Our work
        </Button>
      </div>
    </Container>
  );
}

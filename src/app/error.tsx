"use client";

import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Layout";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <Container className="py-24 text-center">
      <h1 className="font-display text-4xl text-ink">Something went wrong.</h1>
      <p className="mx-auto mt-4 max-w-md text-ink-secondary">
        Please try again. If the problem continues, contact CDRS using the details on the contact page.
      </p>
      <div className="mt-8 flex justify-center gap-3">
        <Button type="button" onClick={reset}>
          Try again
        </Button>
        <Button href="/contact" variant="outline">
          Contact
        </Button>
      </div>
    </Container>
  );
}

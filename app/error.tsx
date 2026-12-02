"use client";

export default function Error({ reset }: { reset: () => void }) {
  return (
    <main className="shell empty" role="alert">
      <h1>Something went wrong</h1>
      <p>We could not load this page.</p>
      <button className="button" type="button" onClick={() => reset()}>
        Try again
      </button>
    </main>
  );
}

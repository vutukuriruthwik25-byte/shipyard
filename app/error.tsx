"use client";

export default function Error({ reset }: { reset: () => void }) { return <main className="shell empty"><h1>Something went wrong</h1><p>We could not load this page.</p><button className="button" onClick={() => reset()}>Try again</button></main>; }

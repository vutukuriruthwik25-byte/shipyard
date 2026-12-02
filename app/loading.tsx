export default function Loading() {
  return (
    <main className="shell empty" aria-busy="true">
      <p className="loading" role="status" aria-live="polite">
        Loading ShipYard…
      </p>
    </main>
  );
}

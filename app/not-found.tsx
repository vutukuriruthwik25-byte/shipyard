import Link from "next/link";

export default function NotFound() { return <main className="shell empty"><h1>Product not found</h1><p>We could not find that item.</p><Link href="/" className="button">← Back to catalog</Link></main>; }

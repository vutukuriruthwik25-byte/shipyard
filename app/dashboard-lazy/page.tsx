"use client";

import dynamic from "next/dynamic";

const Reviews = dynamic(() => import("../components/Reviews"), { ssr: false, loading: () => <p className="loading">Loading reviews…</p> });

export default function LazyDashboard() { return <main className="shell empty"><h1>Lazy dashboard</h1><p>The heavy Reviews widget is loaded in its own chunk.</p><Reviews productId="lazy" /></main>; }

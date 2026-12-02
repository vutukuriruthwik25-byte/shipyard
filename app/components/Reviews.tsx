"use client";

import { reviewNotes } from "./reviews-data";

export default function Reviews({ productId }: { productId: string }) {
  return <section className="reviews"><h2>Field notes</h2><p>Built for real days, tested by makers who keep moving.</p><div className="review-row"><span>★★★★★</span><span>4.8 average from ShipYard testers</span><span>Product: {productId}</span></div><small>{reviewNotes.length} verified notes available</small></section>;
}

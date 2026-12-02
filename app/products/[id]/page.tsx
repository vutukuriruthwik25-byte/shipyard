import type { Metadata } from "next";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, products } from "../../data/products";

const Reviews = dynamic(() => import("../../components/Reviews"), { loading: () => <p className="loading">Loading field notes…</p> });

export function generateStaticParams() { return products.map((product) => ({ id: product.id })); }

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  return product ? { title: `${product.name} | ShipYard`, description: product.tagline } : { title: "Product not found | ShipYard" };
}

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();
  return (
    <main className="shell">
      <Link href="/" className="back-link">← Back to catalog</Link>
      <article className="detail">
        <div className="detail-art">
          <Image
            src={product.image}
            alt={product.name}
            width={720}
            height={540}
            sizes="(max-width: 760px) 100vw, 720px"
            priority
            className="detail-img"
          />
        </div>
        <div className="detail-body">
          <span className="eyebrow">{product.category}</span>
          <h1>{product.name}</h1>
          <p className="tagline">{product.tagline}</p>
          <strong className="price">${product.price}</strong>
          <p>{product.description}</p>
          <h2>Specs</h2>
          <ul>{product.specs.map((spec) => <li key={spec}>{spec}</li>)}</ul>
        </div>
      </article>
      <Reviews productId={product.id} />
    </main>
  );
}

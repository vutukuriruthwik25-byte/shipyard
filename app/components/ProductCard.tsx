import Image from "next/image";
import Link from "next/link";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/products/${product.id}`} className="card">
      <div className="card-art"><Image src={product.image} alt={product.name} width={460} height={345} sizes="(max-width: 560px) 100vw, (max-width: 1100px) 50vw, 230px" quality={80} className="card-img" /></div>
      <div className="card-body"><span className="eyebrow">{product.category}</span><h2>{product.name}</h2><p>{product.tagline}</p><strong>${product.price}</strong></div>
    </Link>
  );
}

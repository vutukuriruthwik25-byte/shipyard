import type { Metadata } from "next";
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";

export const metadata: Metadata = { title: "ShipYard: Gear for makers", description: "Browse sneakers, audio, wearables, and gadgets in the ShipYard catalog." };

export default function HomePage() {
  return <main className="shell"><header className="hero"><nav><Link href="/" className="brand">⚓ ShipYard</Link><div className="nav-links"><a href="#Sneakers">Sneakers</a><a href="#Audio">Audio</a><a href="#Wearables">Wearables</a><a href="#Gadgets">Gadgets</a></div></nav><div className="hero-copy"><span className="eyebrow">NEW SEASON GEAR</span><h1>Build. Run. Explore.</h1><p>ShipYard stocks the gear that keeps up with you, from trail shoes to pocket cameras.</p><div className="stats"><span><b>8</b>Products</span><span><b>4</b>Categories</span><span><b>4.5★</b>Avg rating</span></div></div></header><section className="catalog"><div className="section-head"><div><span className="eyebrow">THE CATALOG</span><h2>All products</h2></div><span>{products.length} items</span></div><div className="grid">{products.map((product) => <ProductCard key={product.id} product={product} />)}</div></section></main>;
}

import Link from "next/link";

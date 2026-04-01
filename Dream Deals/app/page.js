import ProductCard from "../components/ProductCard";

export default function Home() {
  const demoProducts = Array.from({ length: 10 }).map((_, i) => ({
    name: `منتج رقم ${i + 1}`,
    image: `https://picsum.photos/400?random=${i}`,
    priceAfter: "89",
    priceBefore: "129",
    discount: "30%",
    link: "https://google.com",
  }));

  return (
    <main className="px-4 py-6">
      <header className="text-center text-3xl font-semibold mb-6">
        Dream Deals | عروض الأحلام
      </header>

      <div className="grid grid-cols-2 gap-4">
        {demoProducts.map((p, i) => (
          <ProductCard key={i} product={p} />
        ))}
      </div>
    </main>
  );
}
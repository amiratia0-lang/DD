export default function ProductCard({ product }) {
  return (
    <div className="bg-block border border-borderc rounded-xl overflow-hidden">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-cover"
      />

      <div className="p-3">
        <h2 className="text-sm font-semibold mb-2 line-clamp-2">{product.name}</h2>

        <div className="flex items-center gap-2 mb-2">
          <span className="font-bold text-lg">{product.priceAfter} SAR</span>
          <span className="line-through text-gray-400 text-sm">
            {product.priceBefore} SAR
          </span>
        </div>

        <div className="text-black bg-white w-fit px-2 py-1 rounded-md text-xs font-bold mb-3">
          {product.discount}
        </div>

        <a
          href={product.link}
          target="_blank"
          className="block text-center bg-white text-black py-2 rounded-lg font-bold"
        >
          تسوّق الآن
        </a>
      </div>
    </div>
  );
}
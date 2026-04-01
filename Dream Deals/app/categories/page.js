const categories = [
  { key: "today", ar: "عروض اليوم" },
  { key: "electronics", ar: "إلكترونيات" },
  { key: "fashion", ar: "موضة" },
  { key: "beauty", ar: "جمال" },
  { key: "home", ar: "المنزل" },
  { key: "kitchen", ar: "المطبخ" },
  { key: "health", ar: "الصحة" },
  { key: "perfumes", ar: "العطور" },
  { key: "supermarket", ar: "سوبرماركت" }
];

export default function Categories() {
  return (
    <main className="px-4 py-6">
      <h1 className="text-2xl font-bold mb-6 text-center">الأقسام</h1>
      <div className="grid grid-cols-2 gap-4">
        {categories.map((cat) => (
          <div
            key={cat.key}
            className="bg-block border border-borderc rounded-xl p-6 text-center font-semibold cursor-pointer"
          >
            {cat.ar}
          </div>
        ))}
      </div>
    </main>
  );
}
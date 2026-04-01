const stores = [
  "Amazon",
  "Noon",
  "SHEIN",
  "Namshi",
  "Salla",
  "Nice One",
  "Golden Scent",
  "Brands For Less"
];

export default function Stores() {
  return (
    <main className="px-4 py-6">
      <h1 className="text-2xl font-bold mb-6 text-center">المتاجر المخفضة</h1>
      <div className="grid grid-cols-2 gap-4">
        {stores.map((s, i) => (
          <div
            key={i}
            className="bg-block border border-borderc rounded-xl p-6 text-center font-semibold"
          >
            {s}
          </div>
        ))}
      </div>
    </main>
  );
}
export default async function ProductsPage() {
  const res = await fetch("https://fakestoreapi.com/products", { cache: "no-store" });
  const products = await res.json();

  return (
    <div>
      <h1>Products</h1>
      <ul>
        {products.map((p) => (
          <li key={p.id}>{p.title}</li>
        ))}
      </ul>
    </div>
  );
}
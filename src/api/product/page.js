export default async function Products() {
  const res = await fetch("https://fakestoreapi.com/products");
  const data = await res.json();
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
}
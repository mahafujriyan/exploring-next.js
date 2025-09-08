"use client";
import useSWR from "swr";

const fetcher = (url) => fetch(url).then(res => res.json());

export default function ProductsClient() {
  const { data, error, isLoading } = useSWR("https://fakestoreapi.com/products", fetcher);

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error loading data</p>;

  return (
    <ul>
      {data.map((p) => (
        <li key={p.id}>{p.title}</li>
      ))}
    </ul>
  );
}

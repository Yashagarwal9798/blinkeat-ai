import { notFound } from 'next/navigation';

export default function ProductPage({ params }: { params: { id: string } }) {
  const { id } = params;
  if (!id) notFound();
  return (
    <div style={{ padding: 24 }}>
      <h2>Product {id}</h2>
      <p>Product detail placeholder.</p>
    </div>
  );
}

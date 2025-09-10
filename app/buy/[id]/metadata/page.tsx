export default function BuyerMetadata({ params }: { params: { id: string } }) {
  return (
    <div className="text-white">
      <h1 className="text-2xl font-bold mb-4">Buyer Metadata</h1>
      <p>Metadata for buyer ID: {params.id}</p>
    </div>
  );
}
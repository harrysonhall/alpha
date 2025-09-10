export default function BuyerDetails({ params }: { params: { id: string } }) {
  return (
    <div className="text-white">
      <h1 className="text-2xl font-bold mb-4">Buyer Details</h1>
      <p>Buyer information for ID: {params.id}</p>
    </div>
  );
}
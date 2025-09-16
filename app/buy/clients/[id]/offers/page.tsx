export default function ClientOffers({ params }: { params: { id: string } }) {
  return (
    <div className="text-white">
      <h2 className="text-2xl font-bold mb-4">Offers</h2>
      <p className="text-[rgb(136,136,136)]">Active and past offers for client {params.id}</p>
    </div>
  );
}
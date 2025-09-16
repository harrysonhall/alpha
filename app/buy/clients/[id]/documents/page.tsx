export default function ClientDocuments({ params }: { params: { id: string } }) {
  return (
    <div className="text-white">
      <h2 className="text-2xl font-bold mb-4">Documents</h2>
      <p className="text-[rgb(136,136,136)]">Contracts, pre-approvals, and forms for client {params.id}</p>
    </div>
  );
}
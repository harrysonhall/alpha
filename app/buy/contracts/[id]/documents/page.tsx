export default function ContractDocuments({ params }: { params: { id: string } }) {
  return (
    <div className="text-white">
      <h2 className="text-2xl font-bold mb-4">Contract Documents</h2>
      <p className="text-[rgb(136,136,136)]">Purchase agreement, disclosures, and addendums for contract {params.id}</p>
    </div>
  );
}
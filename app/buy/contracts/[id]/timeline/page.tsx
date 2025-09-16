export default function ContractTimeline({ params }: { params: { id: string } }) {
  return (
    <div className="text-white">
      <h2 className="text-2xl font-bold mb-4">Contract Timeline</h2>
      <p className="text-[rgb(136,136,136)]">Transaction milestones and deadlines for contract {params.id}</p>
    </div>
  );
}
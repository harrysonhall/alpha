export default function ClientTimeline({ params }: { params: { id: string } }) {
  return (
    <div className="text-white">
      <h2 className="text-2xl font-bold mb-4">Transaction Timeline</h2>
      <p className="text-[rgb(136,136,136)]">Contract milestones and deadlines for client {params.id}</p>
    </div>
  );
}
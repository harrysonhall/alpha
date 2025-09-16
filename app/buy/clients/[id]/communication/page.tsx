export default function ClientCommunication({ params }: { params: { id: string } }) {
  return (
    <div className="text-white">
      <h2 className="text-2xl font-bold mb-4">Communication</h2>
      <p className="text-[rgb(136,136,136)]">Email threads, text messages, and call logs for client {params.id}</p>
    </div>
  );
}
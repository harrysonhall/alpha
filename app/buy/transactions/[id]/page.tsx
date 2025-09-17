import { redirect } from "next/navigation";

export default function ContractPage({ params }: { params: { id: string } }) {
  redirect(`/buy/contracts/${params.id}/overview`);
}
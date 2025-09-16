import { redirect } from "next/navigation";

export default function LeadPage({ params }: { params: { id: string } }) {
  redirect(`/buy/leads/${params.id}/details`);
}
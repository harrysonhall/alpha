import { redirect } from "next/navigation";

export default function BuyerDetail({ params }: { params: { id: string } }) {
  redirect(`/buy/${params.id}/overview`);
}
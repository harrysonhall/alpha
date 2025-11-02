"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const leadsData = [
  { id: 101, name: "Jennifer Smith", source: "Zillow", status: "New", date: "Today", interest: "3BR under $400k" },
  { id: 102, name: "Mark Thompson", source: "Instagram", status: "Contacted", date: "Yesterday", interest: "Selling 456 Oak Ave" },
  { id: 103, name: "Lisa Anderson", source: "TikTok", status: "Qualifying", date: "2 days ago", interest: "First-time buyer" },
  { id: 104, name: "Chris Martinez", source: "Redfin", status: "New", date: "3 days ago", interest: "Downsizing" },
  { id: 105, name: "Amanda Lee", source: "Zillow", status: "Follow-up", date: "5 days ago", interest: "Investment property" },
  { id: 106, name: "Daniel Brown", source: "Other", status: "Cold", date: "1 week ago", interest: "Luxury homes" },
];

export default function Leads() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredLeads = leadsData.filter(lead =>
    lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.source.toLowerCase().includes(searchTerm.toLowerCase()) ||
    lead.interest.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 w-full max-w-[1200px] mx-auto">
      <div className="flex gap-4">
        <input 
          type="text"
          placeholder="Search leads..."
          className="search-input-full"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="btn-primary">
          Add Lead
        </button>
      </div>

      <div>
        <div className="text-white font-bold mb-3">Leads <span className="text-[rgb(100,100,100)]">({filteredLeads.length})</span></div>
        <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] overflow-hidden">
          {filteredLeads.map((lead, index) => (
            <>
              <div 
                key={lead.id} 
                className="min-h-[74px] w-full pl-[16px] pr-[16px] pt-[16px] pb-[16px] flex flex-row items-center gap-[10px] cursor-pointer hover:bg-[rgb(15,15,15)] transition-colors"
                onClick={() => router.push(`/buy/leads/${lead.id}`)}
              >
                <div className="flex-1">{lead.name}</div>
                <div className="text-[rgb(136,136,136)]">from {lead.source}</div>
                <div className="w-[28px] h-[28px] rounded-[9999px] bg-[rgb(10,10,10)] border border-[rgb(41,41,41)]"></div>
              </div>
              {index < filteredLeads.length - 1 && (
                <div className="h-[1px] w-full bg-[rgb(41,41,41)]" />
              )}
            </>
          ))}
        </div>
      </div>
    </div>
  );
}
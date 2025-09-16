"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const clientsData = [
  { id: 1, name: "Sarah Johnson", status: "Searching", property: "Looking for 3BR in Westwood", lastContact: "2 hours ago", stage: "Active" },
  { id: 2, name: "Michael Chen", status: "Offering", property: "456 Maple Avenue", lastContact: "Yesterday", stage: "Active" },
  { id: 3, name: "Emily Rodriguez", status: "In Contract", property: "789 Pine Road - Closing 12/15", lastContact: "Today", stage: "Active" },
  { id: 4, name: "David Kim", status: "Searching", property: "Pre-approved for $350k", lastContact: "3 days ago", stage: "Active" },
  { id: 5, name: "Jessica Brown", status: "In Contract", property: "654 Cedar Lane - Closing 12/20", lastContact: "Today", stage: "Active" },
  { id: 6, name: "Robert Taylor", status: "Closed", property: "987 Birch Court - Closed 11/30", lastContact: "1 week ago", stage: "Past" },
  { id: 7, name: "Maria Garcia", status: "In Contract", property: "147 Willow Way - Closing 12/10", lastContact: "Today", stage: "Active" },
  { id: 8, name: "James Wilson", status: "Closed", property: "258 Spruce Blvd - Closed 11/15", lastContact: "2 weeks ago", stage: "Past" },
];

export default function Clients() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const filteredClients = clientsData.filter(client => {
    const matchesSearch = client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      client.property.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "All" || client.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="flex flex-col gap-6 w-full max-w-[1200px] mx-auto">
      <div className="flex gap-4">
        <input 
          type="text"
          placeholder="Search clients..."
          className="search-input-full"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="btn-primary">
          Add Client
        </button>
      </div>

      <div className="flex gap-2">
        {["All", "Searching", "Offering", "In Contract", "Closed"].map(status => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-[12px] py-[4px] rounded-[4px] text-[14px] transition-colors ${
              filterStatus === status 
                ? 'bg-[oklch(0.717_0.1648_250.794)] text-black' 
                : 'bg-[rgb(31,31,31)] text-[rgb(136,136,136)] hover:bg-[rgb(41,41,41)] hover:text-white'
            }`}
          >
            {status} ({clientsData.filter(c => status === "All" || c.status === status).length})
          </button>
        ))}
      </div>

      <div>
        <div className="text-white font-bold mb-3">Clients <span className="text-[rgb(100,100,100)]">({filteredClients.length})</span></div>
        <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] overflow-hidden">
          {filteredClients.map((client, index) => (
            <>
              <div 
                key={client.id} 
                className="min-h-[74px] w-full pl-[16px] pr-[16px] pt-[16px] pb-[16px] flex flex-row items-center gap-[16px] cursor-pointer hover:bg-[rgb(15,15,15)] transition-colors"
                onClick={() => router.push(`/buy/clients/${client.id}`)}
              >
                <div className="flex-1 flex flex-col justify-center">
                  <div className="text-white text-[18px] font-semibold mb-[4px]">{client.name}</div>
                  <div className="text-[rgb(136,136,136)] text-[14px]">
                    {client.property}
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  <div className="text-[rgb(136,136,136)] text-[12px] mb-[4px]">{client.lastContact}</div>
                  <div className={`px-[8px] py-[2px] rounded-[4px] text-[12px] ${
                    client.status === 'Searching' ? 'bg-[rgb(41,41,41)] text-white' :
                    client.status === 'Offering' ? 'bg-[oklch(0.717_0.1648_250.794)] text-black' :
                    client.status === 'In Contract' ? 'bg-[oklch(0.717_0.1648_250.794)] text-black' :
                    'bg-[rgb(31,31,31)] text-[rgb(136,136,136)]'
                  }`}>
                    {client.status}
                  </div>
                </div>
              </div>
              {index < filteredClients.length - 1 && (
                <div className="h-[1px] w-full bg-[rgb(41,41,41)]" />
              )}
            </>
          ))}
        </div>
      </div>
    </div>
  );
}
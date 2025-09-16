"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const contractsData = [
  { 
    id: 301, 
    property: "789 Pine Road", 
    client: "Emily Rodriguez", 
    status: "Active", 
    stage: "Inspection Period",
    closing: "12/15/2024",
    daysToClose: 15,
    amount: "$425,000"
  },
  { 
    id: 302, 
    property: "654 Cedar Lane", 
    client: "Jessica Brown", 
    status: "Active", 
    stage: "Appraisal",
    closing: "12/20/2024",
    daysToClose: 20,
    amount: "$380,000"
  },
  { 
    id: 303, 
    property: "147 Willow Way", 
    client: "Maria Garcia", 
    status: "Active", 
    stage: "Final Walkthrough",
    closing: "12/10/2024",
    daysToClose: 10,
    amount: "$520,000"
  },
  { 
    id: 304, 
    property: "456 Maple Avenue", 
    client: "Michael Chen", 
    status: "Pending", 
    stage: "Offer Submitted",
    closing: "TBD",
    daysToClose: null,
    amount: "$395,000"
  },
  { 
    id: 305, 
    property: "321 Elm Drive", 
    client: "David Kim", 
    status: "Pending", 
    stage: "Negotiating",
    closing: "TBD",
    daysToClose: null,
    amount: "$340,000"
  },
];

export default function Contracts() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const filteredContracts = contractsData.filter(contract => {
    const matchesSearch = contract.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.client.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "All" || contract.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="flex flex-col gap-6 w-full max-w-[1200px] mx-auto">
      <div className="flex gap-4">
        <input 
          type="text"
          placeholder="Search contracts..."
          className="search-input-full"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="btn-primary">
          New Contract
        </button>
      </div>

      <div className="flex gap-2">
        {["All", "Active", "Pending", "Closing This Week"].map(status => (
          <button
            key={status}
            onClick={() => setFilterStatus(status)}
            className={`px-[12px] py-[4px] rounded-[4px] text-[14px] transition-colors ${
              filterStatus === status 
                ? 'bg-[oklch(0.717_0.1648_250.794)] text-black' 
                : 'bg-[rgb(31,31,31)] text-[rgb(136,136,136)] hover:bg-[rgb(41,41,41)] hover:text-white'
            }`}
          >
            {status} 
            {status === "All" && ` (${contractsData.length})`}
            {status === "Active" && ` (${contractsData.filter(c => c.status === "Active").length})`}
            {status === "Pending" && ` (${contractsData.filter(c => c.status === "Pending").length})`}
            {status === "Closing This Week" && ` (${contractsData.filter(c => c.daysToClose && c.daysToClose <= 7).length})`}
          </button>
        ))}
      </div>

      <div>
        <div className="text-white font-bold mb-3">Contracts <span className="text-[rgb(100,100,100)]">({filteredContracts.length})</span></div>
        <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] overflow-hidden">
          {filteredContracts.map((contract, index) => (
            <>
              <div 
                key={contract.id} 
                className="min-h-[90px] w-full pl-[16px] pr-[16px] pt-[16px] pb-[16px] flex flex-row items-center gap-[16px] cursor-pointer hover:bg-[rgb(15,15,15)] transition-colors"
                onClick={() => router.push(`/buy/contracts/${contract.id}`)}
              >
                <div className="flex-1 flex flex-col justify-center">
                  <div className="text-white text-[20px] font-semibold mb-[4px]">{contract.property}</div>
                  <div className="text-[rgb(136,136,136)] text-[14px] mb-[4px]">
                    {contract.client} • {contract.amount}
                  </div>
                  <div className="text-[rgb(136,136,136)] text-[12px]">
                    {contract.stage}
                  </div>
                </div>
                <div className="flex flex-col items-end">
                  {contract.daysToClose !== null && (
                    <div className={`text-[14px] font-semibold mb-[4px] ${
                      contract.daysToClose <= 7 ? 'text-[oklch(0.717_0.1648_250.794)]' : 'text-white'
                    }`}>
                      {contract.daysToClose} days
                    </div>
                  )}
                  <div className="text-[rgb(136,136,136)] text-[12px] mb-[4px]">
                    Closing: {contract.closing}
                  </div>
                  <div className={`px-[8px] py-[2px] rounded-[4px] text-[12px] ${
                    contract.status === 'Active' ? 'bg-[oklch(0.717_0.1648_250.794)] text-black' :
                    contract.status === 'Pending' ? 'bg-[rgb(41,41,41)] text-white' :
                    'bg-[rgb(31,31,31)] text-[rgb(136,136,136)]'
                  }`}>
                    {contract.status}
                  </div>
                </div>
              </div>
              {index < filteredContracts.length - 1 && (
                <div className="h-[1px] w-full bg-[rgb(41,41,41)]" />
              )}
            </>
          ))}
        </div>
      </div>
    </div>
  );
}
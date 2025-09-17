"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const contractsData = [
  { 
    id: 301, 
    property: "789 Pine Road, Springfield, IL 62701", 
    client: "Emily Rodriguez", 
    status: "Active", 
    stage: "Inspection Period",
    closing: "12/15/2024",
    daysToClose: 15,
    amount: "$425,000",
    progress: 60
  },
  { 
    id: 302, 
    property: "654 Cedar Lane, Oak Park, IL 60301", 
    client: "Jessica Brown", 
    status: "Active", 
    stage: "Appraisal",
    closing: "12/20/2024",
    daysToClose: 20,
    amount: "$380,000",
    progress: 40
  },
  { 
    id: 303, 
    property: "147 Willow Way, Chicago, IL 60614", 
    client: "Maria Garcia", 
    status: "Active", 
    stage: "Final Walkthrough",
    closing: "12/10/2024",
    daysToClose: 10,
    amount: "$520,000",
    progress: 80
  },
  { 
    id: 304, 
    property: "456 Maple Avenue, Evanston, IL 60201", 
    client: "Michael Chen", 
    status: "Pending", 
    stage: "Offer Submitted",
    closing: "TBD",
    daysToClose: null,
    amount: "$395,000",
    progress: 20
  },
  { 
    id: 305, 
    property: "321 Elm Drive, Naperville, IL 60540", 
    client: "David Kim", 
    status: "Pending", 
    stage: "Negotiating",
    closing: "TBD",
    daysToClose: null,
    amount: "$340,000",
    progress: 20
  },
];

export default function Contracts() {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState("");

  const filteredContracts = contractsData.filter(contract => {
    const matchesSearch = contract.property.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contract.client.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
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
                {/* First div - Photo */}
                <div 
                  className="h-[100px] border border-[rgb(31,31,31)] rounded-[6px] bg-[rgb(20,20,20)]"
                  style={{ aspectRatio: '725/441', width: 'auto' }}
                />
                
                {/* Second div - Details */}
                <div className="flex-1 flex flex-col justify-center">
                  <div className="text-white mb-[8px] !text-[24px] font-semibold">{contract.property}</div>
                  <div className="text-[rgb(136,136,136)] text-[14px]">{contract.amount}</div>
                </div>
                
                {/* Third div - Timeline */}
                <div className="w-[33%] ml-auto">
                  <div className="w-full h-[6px] rounded-[9999px] bg-[rgb(31,31,31)] relative mb-[8px]">
                    <div 
                      className="absolute top-0 bottom-0 left-0 h-[6px] rounded-[9999px] bg-[oklch(0.717_0.1648_250.794)]"
                      style={{ width: `${contract.progress}%` }}
                    />
                    <div className={`w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 ${contract.progress >= 20 ? 'bg-[oklch(0.717_0.1648_250.794)]' : 'bg-[rgb(31,31,31)]'}`} style={{ left: 'calc(20% - 6px)' }}></div>
                    <div className={`w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 ${contract.progress >= 40 ? 'bg-[oklch(0.717_0.1648_250.794)]' : 'bg-[rgb(31,31,31)]'}`} style={{ left: 'calc(40% - 6px)' }}></div>
                    <div className={`w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 ${contract.progress >= 60 ? 'bg-[oklch(0.717_0.1648_250.794)]' : 'bg-[rgb(31,31,31)]'}`} style={{ left: 'calc(60% - 6px)' }}></div>
                    <div className={`w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 ${contract.progress >= 80 ? 'bg-[oklch(0.717_0.1648_250.794)]' : 'bg-[rgb(31,31,31)]'}`} style={{ left: 'calc(80% - 6px)' }}></div>
                  </div>
                  <div className="text-[rgb(136,136,136)] text-[12px] text-right">{contract.stage}</div>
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
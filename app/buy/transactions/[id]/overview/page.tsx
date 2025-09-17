"use client";

const contractsData: {[key: string]: any} = {
  "301": { property: "789 Pine Road", client: "Emily Rodriguez", amount: "$425,000", closing: "12/15/2024" },
  "302": { property: "654 Cedar Lane", client: "Jessica Brown", amount: "$380,000", closing: "12/20/2024" },
  "303": { property: "147 Willow Way", client: "Maria Garcia", amount: "$520,000", closing: "12/10/2024" },
  "304": { property: "456 Maple Avenue", client: "Michael Chen", amount: "$395,000", closing: "TBD" },
  "305": { property: "321 Elm Drive", client: "David Kim", amount: "$340,000", closing: "TBD" },
};

export default function ContractOverview({ params }: { params: { id: string } }) {
  const contract = contractsData[params.id] || contractsData["301"];
  
  return (
    <div className="flex flex-col gap-[24px] w-full max-w-[1200px] mx-auto">
      <div className="flex gap-[24px]">
        <div className="flex-1">
          <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] p-[24px]">
            <h2 className="text-[20px] font-bold text-white mb-[16px]">Contract Overview</h2>
            
            <div className="flex items-center gap-[24px] mb-[24px]">
              <div 
                className="h-[200px] border border-[rgb(31,31,31)] rounded-[6px] bg-[rgb(20,20,20)]"
                style={{ aspectRatio: '725/441', width: 'auto' }}
              />
              <div className="flex-1">
                <div className="text-white text-[32px] font-semibold mb-[8px]">{contract.property}</div>
                <div className="text-[rgb(136,136,136)] text-[16px] mb-[4px]">Client: {contract.client}</div>
                <div className="text-[rgb(136,136,136)] text-[16px] mb-[4px]">Purchase Price: {contract.amount}</div>
                <div className="text-[rgb(136,136,136)] text-[16px]">Closing Date: {contract.closing}</div>
              </div>
            </div>

            <div className="space-y-[16px]">
              <div>
                <div className="text-[rgb(136,136,136)] text-[12px] mb-[4px]">Contract Status</div>
                <div className="text-white text-[16px]">Active - In Escrow</div>
              </div>
              <div>
                <div className="text-[rgb(136,136,136)] text-[12px] mb-[4px]">Earnest Money</div>
                <div className="text-white text-[16px]">$10,000 - Deposited</div>
              </div>
              <div>
                <div className="text-[rgb(136,136,136)] text-[12px] mb-[4px]">Contingencies</div>
                <div className="text-white text-[16px]">Inspection, Appraisal, Financing</div>
              </div>
            </div>
          </div>
        </div>

        <div className="w-[350px]">
          <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] p-[24px]">
            <h3 className="text-[16px] font-bold text-white mb-[16px]">Key Dates</h3>
            <div className="space-y-[12px]">
              <div className="flex justify-between">
                <span className="text-[rgb(136,136,136)] text-[14px]">Contract Executed</span>
                <span className="text-white text-[14px]">11/20/2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[rgb(136,136,136)] text-[14px]">Inspection Deadline</span>
                <span className="text-white text-[14px]">12/01/2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[rgb(136,136,136)] text-[14px]">Appraisal Deadline</span>
                <span className="text-white text-[14px]">12/05/2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[rgb(136,136,136)] text-[14px]">Loan Approval</span>
                <span className="text-white text-[14px]">12/08/2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[rgb(136,136,136)] text-[14px]">Final Walkthrough</span>
                <span className="text-white text-[14px]">12/14/2024</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[rgb(136,136,136)] text-[14px]">Closing Date</span>
                <span className="text-[oklch(0.717_0.1648_250.794)] text-[14px] font-semibold">{contract.closing}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] p-[24px]">
        <h3 className="text-[16px] font-bold text-white mb-[16px]">Recent Activity</h3>
        <div className="space-y-[8px] text-[rgb(200,200,200)] text-[14px]">
          <div>• Inspection report received - 3 minor issues identified</div>
          <div>• Appraisal ordered - scheduled for 12/03</div>
          <div>• Buyer's loan application submitted to lender</div>
          <div>• Title search in progress</div>
          <div>• HOA documents delivered to buyer</div>
        </div>
      </div>
    </div>
  );
}
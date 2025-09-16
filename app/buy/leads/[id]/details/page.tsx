"use client";

const leadsData: {[key: string]: any} = {
  "101": { name: "John Anderson", email: "john.anderson@email.com", phone: "(555) 123-4567", source: "Website Inquiry", status: "New", interest: "3BR Home in Westwood" },
  "102": { name: "Lisa Thompson", email: "lisa.t@email.com", phone: "(555) 234-5678", source: "Open House", status: "Contacted", interest: "First-time buyer, pre-approval pending" },
  "103": { name: "Mark Williams", email: "mwilliams@email.com", phone: "(555) 345-6789", source: "Referral", status: "Qualified", interest: "Investment property under $500k" },
  "104": { name: "Jennifer Davis", email: "jdavis@email.com", phone: "(555) 456-7890", source: "Zillow", status: "New", interest: "Condo downtown" },
};

export default function LeadDetails({ params }: { params: { id: string } }) {
  const lead = leadsData[params.id] || leadsData["101"];
  
  return (
    <div className="flex flex-col gap-[24px] w-full max-w-[1200px] mx-auto">
      <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] p-[24px]">
        <h2 className="text-[20px] font-bold text-white mb-[16px]">Lead Details</h2>
        
        <div className="flex gap-[32px]">
          <div className="flex-1 space-y-[16px]">
            <div>
              <div className="text-[rgb(136,136,136)] text-[12px] mb-[4px]">Name</div>
              <div className="text-white text-[18px] font-semibold">{lead.name}</div>
            </div>
            <div>
              <div className="text-[rgb(136,136,136)] text-[12px] mb-[4px]">Email</div>
              <div className="text-white text-[16px]">{lead.email}</div>
            </div>
            <div>
              <div className="text-[rgb(136,136,136)] text-[12px] mb-[4px]">Phone</div>
              <div className="text-white text-[16px]">{lead.phone}</div>
            </div>
          </div>
          
          <div className="flex-1 space-y-[16px]">
            <div>
              <div className="text-[rgb(136,136,136)] text-[12px] mb-[4px]">Lead Source</div>
              <div className="text-white text-[16px]">{lead.source}</div>
            </div>
            <div>
              <div className="text-[rgb(136,136,136)] text-[12px] mb-[4px]">Status</div>
              <div className={`inline-block px-[8px] py-[2px] rounded-[4px] text-[14px] ${
                lead.status === 'New' ? 'bg-[oklch(0.717_0.1648_250.794)] text-black' :
                lead.status === 'Contacted' ? 'bg-[rgb(41,41,41)] text-white' :
                'bg-[rgb(31,31,31)] text-[rgb(136,136,136)]'
              }`}>
                {lead.status}
              </div>
            </div>
            <div>
              <div className="text-[rgb(136,136,136)] text-[12px] mb-[4px]">Interest</div>
              <div className="text-white text-[16px]">{lead.interest}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] p-[24px]">
        <h3 className="text-[16px] font-bold text-white mb-[16px]">Quick Actions</h3>
        <div className="flex gap-[8px]">
          <button className="px-[16px] py-[8px] bg-[rgb(41,41,41)] text-white rounded-[4px] hover:bg-[rgb(51,51,51)] transition-colors">
            Send Email
          </button>
          <button className="px-[16px] py-[8px] bg-[rgb(41,41,41)] text-white rounded-[4px] hover:bg-[rgb(51,51,51)] transition-colors">
            Schedule Call
          </button>
          <button className="px-[16px] py-[8px] bg-[rgb(41,41,41)] text-white rounded-[4px] hover:bg-[rgb(51,51,51)] transition-colors">
            Add Note
          </button>
          <button className="px-[16px] py-[8px] bg-[oklch(0.717_0.1648_250.794)] text-black rounded-[4px] hover:opacity-90 transition-opacity">
            Convert to Client
          </button>
        </div>
      </div>

      <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] p-[24px]">
        <h3 className="text-[16px] font-bold text-white mb-[16px]">Notes</h3>
        <div className="space-y-[8px] text-[rgb(200,200,200)] text-[14px]">
          <div>• Initial inquiry about properties in Westwood area</div>
          <div>• Prefers modern homes with home office space</div>
          <div>• Budget range: $400k - $450k</div>
          <div>• Timeline: Looking to buy within 3 months</div>
        </div>
      </div>
    </div>
  );
}
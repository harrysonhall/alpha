"use client";

import { useState } from "react";

const mailData = [
  { id: 1, from: "Sarah Johnson", subject: "Question about 456 Maple Ave", preview: "Hi, I wanted to ask about the property on Maple Avenue. Is it still...", time: "10:32 AM", unread: true },
  { id: 2, from: "Michael Chen", subject: "Pre-approval documents", preview: "Please find attached my pre-approval letter and financial statements...", time: "9:15 AM", unread: true },
  { id: 3, from: "Emily Rodriguez", subject: "RE: Inspection report", preview: "Thank you for sending the inspection report. I've reviewed it and...", time: "Yesterday", unread: false },
  { id: 4, from: "Listing Agent - 789 Pine", subject: "Counter offer received", preview: "The sellers have reviewed your offer and would like to counter with...", time: "Yesterday", unread: false },
  { id: 5, from: "David Kim", subject: "Showing request for Saturday", preview: "I'd like to schedule viewings for the three properties we discussed...", time: "2 days ago", unread: false },
];

export default function Mail() {
  const [selectedMail, setSelectedMail] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredMail = mailData.filter(mail => 
    mail.from.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mail.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mail.preview.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col gap-6 w-full max-w-[1400px] mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-[24px] font-bold text-white">Mail</h1>
        <button className="btn-primary">
          Compose
        </button>
      </div>

      <input 
        type="text"
        placeholder="Search mail..."
        className="search-input-full"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="flex gap-4">
        <div className="w-[300px] flex flex-col gap-2">
          <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] p-[16px]">
            <div className="flex flex-col gap-2">
              <div className="text-white font-semibold cursor-pointer hover:text-[oklch(0.717_0.1648_250.794)] transition-colors">Inbox (2)</div>
              <div className="text-[rgb(136,136,136)] cursor-pointer hover:text-white transition-colors">Sent</div>
              <div className="text-[rgb(136,136,136)] cursor-pointer hover:text-white transition-colors">Drafts</div>
              <div className="text-[rgb(136,136,136)] cursor-pointer hover:text-white transition-colors">Archive</div>
            </div>
          </div>
        </div>

        <div className="flex-1">
          <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] overflow-hidden">
            {filteredMail.map((mail, index) => (
              <>
                <div 
                  key={mail.id}
                  className={`min-h-[80px] w-full pl-[16px] pr-[16px] pt-[12px] pb-[12px] flex flex-row items-center gap-[16px] cursor-pointer hover:bg-[rgb(15,15,15)] transition-colors ${
                    mail.unread ? 'bg-[rgb(15,15,15)]' : ''
                  }`}
                  onClick={() => setSelectedMail(mail.id)}
                >
                  <div className="flex-1 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-[4px]">
                      {mail.unread && (
                        <div className="w-[8px] h-[8px] bg-[oklch(0.717_0.1648_250.794)] rounded-full"></div>
                      )}
                      <div className={`text-[16px] ${mail.unread ? 'text-white font-semibold' : 'text-[rgb(200,200,200)]'}`}>
                        {mail.from}
                      </div>
                      <div className="text-[rgb(100,100,100)] text-[12px] ml-auto">{mail.time}</div>
                    </div>
                    <div className={`text-[14px] mb-[2px] ${mail.unread ? 'text-white' : 'text-[rgb(200,200,200)]'}`}>
                      {mail.subject}
                    </div>
                    <div className="text-[rgb(136,136,136)] text-[13px] truncate">
                      {mail.preview}
                    </div>
                  </div>
                </div>
                {index < filteredMail.length - 1 && (
                  <div className="h-[1px] w-full bg-[rgb(41,41,41)]" />
                )}
              </>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
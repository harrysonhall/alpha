"use client";

const timelineData = [
  {
    id: 1,
    type: "email",
    author: "You",
    action: "sent email",
    subject: "Introduction and Property Options",
    time: "2 days ago",
    content: "Hi John, Thanks for reaching out about properties in Westwood. I've found several options that match your criteria...",
    status: "delivered"
  },
  {
    id: 2,
    type: "note",
    author: "System",
    action: "added note",
    time: "2 days ago",
    content: "Lead source: Website inquiry - Looking for 3BR in Westwood area",
    isSystem: true
  },
  {
    id: 3,
    type: "call",
    author: "You",
    action: "logged call",
    time: "Yesterday",
    content: "Initial consultation call - 15 minutes. Discussed budget ($400-450k), timeline (3 months), and preferred neighborhoods.",
    duration: "15 min"
  },
  {
    id: 4,
    type: "email",
    author: "John Anderson",
    action: "replied to email",
    time: "Yesterday",
    content: "Thank you for the property suggestions. I'm particularly interested in the one on Maple Avenue. Can we schedule a viewing?",
    status: "received"
  },
  {
    id: 5,
    type: "status",
    author: "You",
    action: "changed status",
    time: "Yesterday",
    oldStatus: "New",
    newStatus: "Contacted",
    isSystem: true
  },
  {
    id: 6,
    type: "task",
    author: "You",
    action: "scheduled viewing",
    time: "23 hours ago",
    content: "Property viewing scheduled for Saturday 2:00 PM - 456 Maple Avenue",
    date: "Dec 14, 2024"
  }
];

export default function LeadCommunication({ params }: { params: { id: string } }) {
  return (
    <div className="w-full max-w-[1000px] mx-auto">
      <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px]">
        {/* Header */}
        <div className="px-[16px] py-[12px] border-b border-[rgb(41,41,41)]">
          <div className="flex items-center justify-between">
            <h2 className="text-[16px] font-semibold text-white">Communication Timeline</h2>
            <div className="flex gap-[8px]">
              <button className="px-[12px] py-[4px] bg-[rgb(41,41,41)] text-white rounded-[4px] text-[14px] hover:bg-[rgb(51,51,51)] transition-colors">
                Add Note
              </button>
              <button className="px-[12px] py-[4px] bg-[oklch(0.717_0.1648_250.794)] text-black rounded-[4px] text-[14px] hover:opacity-90 transition-opacity">
                Send Email
              </button>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {timelineData.map((item, index) => (
            <div key={item.id} className="relative">
              {/* Timeline line */}
              {index < timelineData.length - 1 && (
                <div className="absolute left-[40px] top-[40px] bottom-0 w-[2px] bg-[rgb(41,41,41)]"></div>
              )}
              
              {/* Timeline item */}
              <div className="flex gap-[16px] px-[16px] py-[16px] hover:bg-[rgb(15,15,15)] transition-colors">
                {/* Icon/Avatar */}
                <div className="relative z-10 flex-shrink-0">
                  <div className={`w-[32px] h-[32px] rounded-full flex items-center justify-center text-[12px] ${
                    item.type === 'email' ? 'bg-[rgb(41,41,41)] text-white' :
                    item.type === 'call' ? 'bg-[rgb(41,41,41)] text-white' :
                    item.type === 'note' ? 'bg-[rgb(31,31,31)] text-[rgb(136,136,136)]' :
                    item.type === 'status' ? 'bg-[oklch(0.717_0.1648_250.794)] text-black' :
                    item.type === 'task' ? 'bg-[rgb(41,41,41)] text-white' :
                    'bg-[rgb(31,31,31)] text-[rgb(136,136,136)]'
                  }`}>
                    {item.type === 'email' ? '✉' :
                     item.type === 'call' ? '📞' :
                     item.type === 'note' ? '📝' :
                     item.type === 'status' ? '●' :
                     item.type === 'task' ? '📅' :
                     '•'}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  {/* Header line */}
                  <div className="flex items-center gap-[8px] mb-[4px]">
                    <span className="font-semibold text-white text-[14px]">{item.author}</span>
                    <span className="text-[rgb(136,136,136)] text-[14px]">{item.action}</span>
                    {item.subject && (
                      <span className="text-white text-[14px]">"{item.subject}"</span>
                    )}
                    {item.oldStatus && item.newStatus && (
                      <>
                        <span className="px-[6px] py-[1px] bg-[rgb(41,41,41)] text-[rgb(200,200,200)] rounded-[4px] text-[12px]">
                          {item.oldStatus}
                        </span>
                        <span className="text-[rgb(136,136,136)]">→</span>
                        <span className="px-[6px] py-[1px] bg-[oklch(0.717_0.1648_250.794)] text-black rounded-[4px] text-[12px]">
                          {item.newStatus}
                        </span>
                      </>
                    )}
                    <span className="text-[rgb(100,100,100)] text-[14px] ml-auto">{item.time}</span>
                  </div>

                  {/* Content body */}
                  {item.content && (
                    <div className={`mt-[8px] p-[12px] rounded-[6px] border ${
                      item.isSystem ? 'bg-[rgb(20,20,20)] border-[rgb(31,31,31)]' : 'bg-[rgb(15,15,15)] border-[rgb(41,41,41)]'
                    }`}>
                      <div className="text-[rgb(200,200,200)] text-[14px] whitespace-pre-wrap">{item.content}</div>
                      {item.duration && (
                        <div className="mt-[4px] text-[rgb(136,136,136)] text-[12px]">Duration: {item.duration}</div>
                      )}
                      {item.date && (
                        <div className="mt-[4px] text-[oklch(0.717_0.1648_250.794)] text-[12px] font-semibold">{item.date}</div>
                      )}
                    </div>
                  )}

                  {/* Actions */}
                  {item.type === 'email' && !item.isSystem && (
                    <div className="flex gap-[8px] mt-[8px]">
                      <button className="text-[rgb(136,136,136)] hover:text-white text-[12px] transition-colors">
                        Reply
                      </button>
                      <span className="text-[rgb(60,60,60)]">•</span>
                      <button className="text-[rgb(136,136,136)] hover:text-white text-[12px] transition-colors">
                        Forward
                      </button>
                      {item.status && (
                        <>
                          <span className="text-[rgb(60,60,60)]">•</span>
                          <span className={`text-[12px] ${
                            item.status === 'delivered' ? 'text-[oklch(0.717_0.1648_250.794)]' : 'text-[rgb(136,136,136)]'
                          }`}>
                            ✓ {item.status}
                          </span>
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add comment section */}
        <div className="border-t border-[rgb(41,41,41)] px-[16px] py-[16px]">
          <div className="flex gap-[12px]">
            <div className="w-[32px] h-[32px] rounded-full bg-[rgb(41,41,41)] flex-shrink-0"></div>
            <div className="flex-1">
              <textarea
                placeholder="Add a note or log an activity..."
                className="w-full min-h-[80px] px-[12px] py-[8px] bg-[rgb(20,20,20)] border border-[rgb(41,41,41)] rounded-[6px] text-white placeholder-[rgb(100,100,100)] resize-none focus:outline-none focus:border-[rgb(61,61,61)]"
              />
              <div className="flex justify-end gap-[8px] mt-[8px]">
                <button className="px-[12px] py-[6px] text-[rgb(136,136,136)] hover:text-white text-[14px] transition-colors">
                  Cancel
                </button>
                <button className="px-[16px] py-[6px] bg-[oklch(0.717_0.1648_250.794)] text-black rounded-[4px] text-[14px] hover:opacity-90 transition-opacity">
                  Comment
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
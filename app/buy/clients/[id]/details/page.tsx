const clientsData: {[key: string]: any} = {
  "1": { name: "Sarah Johnson" },
  "2": { name: "Michael Chen" },
  "3": { name: "Emily Rodriguez" },
  "4": { name: "David Kim" },
  "5": { name: "Jessica Brown" },
  "6": { name: "Robert Taylor" },
  "7": { name: "Maria Garcia" },
  "8": { name: "James Wilson" },
};

export default function BuyerOverview({ params }: { params: { id: string } }) {
  const client = clientsData[params.id] || { name: "Client" };
  
  return (
    <>
      {/* Header Section */}
      <div className="h-[156px] pl-[24px] pr-[24px] border-b border-[oklch(1_0_0_/_0.15)] flex items-center w-full">
        <div style={{ fontSize: '32px', color: '#ededed' }}>
          {client.name}
        </div>
      </div>

      <div className="flex flex-col gap-6 w-full max-w-[1200px] mx-auto">
        {/* First Section - Overview */}
        <div>
          <div className="text-white font-bold mb-[11px]" style={{ fontSize: '24px' }}>
            Overview
          </div>
          <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] pl-[16px] pr-[16px] pt-[16px] pb-[16px]">
            <div 
              className="border border-[rgb(31,31,31)] rounded-[6px] bg-[rgb(20,20,20)]"
              style={{ width: '430px', aspectRatio: '725/441' }}
            />
          </div>
        </div>

        {/* Second Section - Timeline */}
        <div>
          <div className="text-white font-bold mb-[11px]" style={{ fontSize: '24px' }}>
            Timeline
          </div>
          <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px]">
            {/* Progress Bar Wrapper */}
            <div className="w-full min-h-[200px] mb-[16px] flex items-center justify-center pl-[16px] pr-[16px]">
              {/* Progress Bar */}
              <div className="w-full h-[6px] rounded-[9999px] bg-[rgb(31,31,31)] relative">
                <div 
                  className="absolute top-0 bottom-0 left-0 h-[6px] rounded-[9999px] bg-[oklch(0.717_0.1648_250.794)]"
                  style={{ width: '60%' }}
                />
                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)]" style={{ left: 'calc(20% - 6px)' }}></div>
                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)]" style={{ left: 'calc(40% - 6px)' }}></div>
                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)]" style={{ left: 'calc(60% - 6px)' }}></div>
                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[rgb(31,31,31)]" style={{ left: 'calc(80% - 6px)' }}></div>
              </div>
            </div>
            
            {/* Completed and Incomplete sections */}
            <div className="flex flex-row border-t border-[rgb(41,41,41)]">
              <div className="pl-[16px] pr-[16px] pt-[16px] pb-[16px] flex-1 min-h-[200px]">
                <div className="text-white font-bold" style={{ fontSize: '24px' }}>
                  Completed
                </div>
              </div>
              
              {/* Divider */}
              <div className="w-[1px] bg-[rgb(41,41,41)] self-stretch"></div>
              
              <div className="pl-[16px] pr-[16px] pt-[16px] pb-[16px] flex-1 min-h-[200px]">
                <div className="text-white font-bold" style={{ fontSize: '24px' }}>
                  Incomplete
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
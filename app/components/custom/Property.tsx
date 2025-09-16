"use client";

export default function Property() {
  return (
    <div className="flex flex-row gap-[16px]">
      {/* Avatar */}
      <div className="w-[40px] h-[40px] bg-[#6B7280] rounded-full" />
      
      {/* Content Container */}
      <div className="flex-1 bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] overflow-hidden">
        {/* Header */}
        <div className="h-[35px] px-[16px] w-full box-border flex flex-row items-center bg-[rgb(20,20,20)] border-b border-[rgb(41,41,41)]">
          <span className="text-[#ededed]">You added 1 property</span>
        </div>
        
        {/* Content */}
        <div className="p-[16px]">
          <div className="flex flex-row gap-[16px] items-center">
            {/* Photo card */}
            <div 
              className="h-[50px] bg-[rgb(20,20,20)] border border-[rgb(41,41,41)] rounded-[6px]"
              style={{ aspectRatio: '725/441', width: 'auto' }}
            />
            
            {/* Property details */}
            <div>
              <div className="text-[#ededed] font-bold">456 Maple Avenue, Chicago, IL 60601</div>
              <div className="text-[rgb(136,136,136)]">$385,000</div>
            </div>
            
            {/* View button */}
            <div 
              className="ml-auto px-[12px] py-[6px] rounded-[6px] border border-[rgb(41,41,41)] bg-black hover:bg-[rgb(20,20,20)] transition-colors cursor-pointer flex flex-row items-center gap-[8px]"
            >
              <span className="text-[#ededed]">View</span>
              <svg height="16" stroke-linejoin="round" viewBox="0 0 16 16" width="16" style={{ color: 'currentcolor' }}>
                <path fillRule="evenodd" clipRule="evenodd" d="M9.53033 2.21968L9 1.68935L7.93934 2.75001L8.46967 3.28034L12.4393 7.25001H1.75H1V8.75001H1.75H12.4393L8.46967 12.7197L7.93934 13.25L9 14.3107L9.53033 13.7803L14.6036 8.70711C14.9941 8.31659 14.9941 7.68342 14.6036 7.2929L9.53033 2.21968Z" fill="currentColor"></path>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
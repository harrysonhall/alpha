export default function Text() {
  return (
    <div className="flex flex-row gap-[16px]">
      {/* Avatar */}
      <div className="w-[40px] h-[40px] bg-[#6B7280] rounded-full" />
      
      {/* Content Container */}
      <div className="flex-1 bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] overflow-hidden">
        {/* Header */}
        <div className="h-[35px] px-[16px] w-full box-border flex flex-row items-center bg-[rgb(20,20,20)] border-b border-[rgb(41,41,41)]">
          <span className="text-[#ededed]">Emily Rodriguez sent a text message 5 hours ago</span>
        </div>
        
        {/* Content */}
        <div className="p-[16px]">
          <span className="text-[#ededed]">Hey! Just checking in about the property on Maple Street. Are we still on for the showing tomorrow at 2pm?</span>
        </div>
      </div>
    </div>
  );
}
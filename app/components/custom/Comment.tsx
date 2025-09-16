export default function Comment() {
  return (
    <div className="flex flex-row gap-[16px]">
      {/* Avatar */}
      <div className="w-[40px] h-[40px] bg-[#6B7280] rounded-full" />
      
      {/* Content Container */}
      <div className="flex-1 bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] overflow-hidden">
        {/* Header */}
        <div className="h-[35px] px-[16px] w-full box-border flex flex-row items-center bg-[rgb(20,20,20)] border-b border-[rgb(41,41,41)]">
          <span className="text-[#ededed]">Alex Thompson commented 19 hours ago</span>
        </div>
        
        {/* Content */}
        <div className="h-[50px]">
        </div>
      </div>
    </div>
  );
}
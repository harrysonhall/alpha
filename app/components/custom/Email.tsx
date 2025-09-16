export default function Email() {
  return (
    <div className="flex flex-row gap-[16px]">
      {/* Avatar */}
      <div className="w-[40px] h-[40px] bg-[#6B7280] rounded-full" />
      
      {/* Content Container */}
      <div className="flex-1 bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] overflow-hidden">
        {/* Header */}
        <div className="h-[35px] px-[16px] w-full box-border flex flex-row items-center bg-[rgb(20,20,20)] border-b border-[rgb(41,41,41)]">
          <span className="text-[#ededed]"><span className="underline">Robert Wilson</span> sent an <span className="underline">Email</span> 3 days ago</span>
        </div>
        
        {/* Content */}
        <div className="p-[16px]">
          <span className="text-[#ededed]">Hi Sarah, I've reviewed the contract for 123 Oak Street and everything looks good. The inspection report came back clean. Let me know if you need any additional documents from my end. Thanks!</span>
        </div>
      </div>
    </div>
  );
}
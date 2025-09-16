export default function Document() {
  return (
    <div className="flex flex-row gap-[16px] items-center pl-[56px]">
      {/* Icon */}
      <div className="w-[32px] h-[32px] bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-full grid place-items-center">
      </div>
      
      {/* Text */}
      <div className="text-[#ededed]">
        Transaction Agent added <span className="underline">1 document</span> from <span className="underline">Email</span>, 3 days ago
      </div>
    </div>
  );
}
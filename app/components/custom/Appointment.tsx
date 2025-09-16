export default function Appointment() {
  return (
    <div className="flex flex-row gap-[16px] items-center pl-[56px]">
      {/* Icon */}
      <div className="w-[32px] h-[32px] bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-full grid place-items-center">
      </div>
      
      {/* Text */}
      <div className="text-[#ededed]">
        You scheduled 1 showing for 3:00pm to 4:00pm on Sunday, 10 minutes ago
      </div>
    </div>
  );
}
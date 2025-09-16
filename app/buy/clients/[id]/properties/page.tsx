export default function ClientProperties({ params }: { params: { id: string } }) {
  return (
    <>
      <div className="flex flex-row gap-[48px] w-full max-w-[1200px] mx-auto mt-[50px]">
        <div className="flex-1">
          {/* Properties Section */}
          <div>
            <div className="text-white font-bold mb-[45px] !text-[24px]">
              Properties
            </div>
            
            {/* Input section */}
            <div className="flex flex-row items-center mb-[16px]">
              <input 
                type="text" 
                placeholder="Search properties..."
                className="flex-1 bg-transparent border border-[rgb(41,41,41)] rounded-[6px] px-[12px] py-[8px] text-white outline-none focus:border-[rgb(100,100,100)]"
              />
              <div className="ml-[16px] text-white cursor-pointer">
                Add New
              </div>
            </div>
            
            {/* Content area */}
            <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] min-h-[50px]">
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default function ClientDocuments({ params }: { params: { id: string } }) {
  return (
    <>
      <div className="flex flex-row gap-[48px] w-full max-w-[1200px] mx-auto mt-[50px]">
        <div className="flex-1">
          {/* Documents Section */}
          <div>
            <div className="text-white font-bold mb-[45px] !text-[24px]">
              Documents
            </div>
            
            {/* Input section */}
            <div className="flex flex-row items-center mb-[16px]">
              <input 
                type="text" 
                placeholder="Search documents..."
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
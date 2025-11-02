export default function Dashboard() {
    return (
        <div id="details-container" className="flex flex-row gap-[48px] w-full max-w-[1200px] mx-auto mt-[50px]">
            <div className="flex-1">
                <div>
                    <div className="text-white font-bold mb-[16px] !text-[24px]">
                        Overview
                    </div>

                    <div className="font-bold !text-[44px]">Hello world</div>

                    {/* Section 1 - In Contract */}
                    <div className="bg-[rgb(197,18,18)] border border-[rgb(41,41,41)] rounded-[6px]">
                        {/* Header */}
                        <div className="flex flex-row p-[20px] items-center justify-between gap-[20px]">
                            <div className="font-bold !text-[32px]">In Contract</div>
                            <div className="w-[300px] min-w-[150px] h-[6px] rounded-[9999px] bg-[rgb(31,31,31)] relative">
                                <div className="absolute top-0 bottom-0 left-0 h-[6px] rounded-[9999px] bg-[oklch(0.717_0.1648_250.794)]" style={{ width: '80%' }} />
                                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)]" style={{ left: 'calc(20% - 6px)' }}></div>
                                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)]" style={{ left: 'calc(40% - 6px)' }}></div>
                                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)]" style={{ left: 'calc(60% - 6px)' }}></div>
                                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)]" style={{ left: 'calc(80% - 6px)' }}></div>
                            </div>
                        </div>
                        {/* Container */}
                        <div className="m-[20px] bg-[rgb(20,20,20)] border border-[rgb(41,41,41)] rounded-[10px]">
                            <div className="p-[20px] border-b border-[rgb(41,41,41)]"></div>
                            <div className="p-[20px] border-b border-[rgb(41,41,41)]"></div>
                            <div className="p-[20px] border-b border-[rgb(41,41,41)]"></div>
                            <div className="p-[20px] border-b border-[rgb(41,41,41)]"></div>
                            <div className="p-[20px]"></div>
                        </div>
                    </div>

                    {/* Section 2 - Offer Sent */}
                    <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] mt-[25px]">
                        {/* Header */}
                        <div className="flex flex-row p-[20px] items-center justify-between gap-[20px]">
                            <div className="font-bold !text-[32px]">Offer Sent</div>
                            <div className="w-[300px] min-w-[150px] h-[6px] rounded-[9999px] bg-[rgb(31,31,31)] relative">
                                <div className="absolute top-0 bottom-0 left-0 h-[6px] rounded-[9999px] bg-[oklch(0.717_0.1648_250.794)]" style={{ width: '60%' }} />
                                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)]" style={{ left: 'calc(20% - 6px)' }}></div>
                                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)]" style={{ left: 'calc(40% - 6px)' }}></div>
                                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)]" style={{ left: 'calc(60% - 6px)' }}></div>
                                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[rgb(31,31,31)]" style={{ left: 'calc(80% - 6px)' }}></div>
                            </div>
                        </div>
                        {/* Container */}
                        <div className="m-[20px] bg-[rgb(20,20,20)] border border-[rgb(41,41,41)] rounded-[10px]">
                            <div className="p-[20px] border-b border-[rgb(41,41,41)]"></div>
                            <div className="p-[20px] border-b border-[rgb(41,41,41)]"></div>
                            <div className="p-[20px] border-b border-[rgb(41,41,41)]"></div>
                            <div className="p-[20px] border-b border-[rgb(41,41,41)]"></div>
                            <div className="p-[20px]"></div>
                        </div>
                    </div>

                    {/* Section 3 - Viewing */}
                    <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] mt-[25px]">
                        {/* Header */}
                        <div className="flex flex-row p-[20px] items-center justify-between gap-[20px]">
                            <div className="font-bold !text-[32px]">Viewing</div>
                            <div className="w-[300px] min-w-[150px] h-[6px] rounded-[9999px] bg-[rgb(31,31,31)] relative">
                                <div className="absolute top-0 bottom-0 left-0 h-[6px] rounded-[9999px] bg-[oklch(0.717_0.1648_250.794)]" style={{ width: '40%' }} />
                                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)]" style={{ left: 'calc(20% - 6px)' }}></div>
                                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)]" style={{ left: 'calc(40% - 6px)' }}></div>
                                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[rgb(31,31,31)]" style={{ left: 'calc(60% - 6px)' }}></div>
                                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[rgb(31,31,31)]" style={{ left: 'calc(80% - 6px)' }}></div>
                            </div>
                        </div>
                        {/* Container */}
                        <div className="m-[20px] bg-[rgb(20,20,20)] border border-[rgb(41,41,41)] rounded-[10px]">
                            <div className="p-[20px] border-b border-[rgb(41,41,41)]"></div>
                            <div className="p-[20px] border-b border-[rgb(41,41,41)]"></div>
                            <div className="p-[20px] border-b border-[rgb(41,41,41)]"></div>
                            <div className="p-[20px] border-b border-[rgb(41,41,41)]"></div>
                            <div className="p-[20px]"></div>
                        </div>
                    </div>

                    {/* Section 4 - Interested */}
                    <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] mt-[25px]">
                        {/* Header */}
                        <div className="flex flex-row p-[20px] items-center justify-between gap-[20px]">
                            <div className="font-bold !text-[32px]">Interested</div>
                            <div className="w-[300px] min-w-[150px] h-[6px] rounded-[9999px] bg-[rgb(31,31,31)] relative">
                                <div className="absolute top-0 bottom-0 left-0 h-[6px] rounded-[9999px] bg-[oklch(0.717_0.1648_250.794)]" style={{ width: '20%' }} />
                                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[oklch(0.717_0.1648_250.794)]" style={{ left: 'calc(20% - 6px)' }}></div>
                                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[rgb(31,31,31)]" style={{ left: 'calc(40% - 6px)' }}></div>
                                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[rgb(31,31,31)]" style={{ left: 'calc(60% - 6px)' }}></div>
                                <div className="w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 bg-[rgb(31,31,31)]" style={{ left: 'calc(80% - 6px)' }}></div>
                            </div>
                        </div>
                        {/* Container */}
                        <div className="m-[20px] bg-[rgb(20,20,20)] border border-[rgb(41,41,41)] rounded-[10px]">
                            <div className="p-[20px] border-b border-[rgb(41,41,41)]"></div>
                            <div className="p-[20px] border-b border-[rgb(41,41,41)]"></div>
                            <div className="p-[20px] border-b border-[rgb(41,41,41)]"></div>
                            <div className="p-[20px] border-b border-[rgb(41,41,41)]"></div>
                            <div className="p-[20px]"></div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
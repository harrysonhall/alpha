"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../../components/Dialog";
import { Input, Label } from "../../components/Input";

const buyerFeedData = [
  { id: 1, name: "Sarah Johnson", address: "123 Oak Street", status: "Viewing properties", progress: 80 },
  { id: 2, name: "Michael Chen", address: "456 Maple Avenue", status: "Pre-approved", progress: 40 },
  { id: 3, name: "Emily Rodriguez", address: "789 Pine Road", status: "Offer submitted", progress: 100 },
  { id: 4, name: "David Kim", address: "321 Elm Drive", status: "Initial consultation", progress: 20 },
  { id: 5, name: "Jessica Brown", address: "654 Cedar Lane", status: "Under contract", progress: 80 },
  { id: 6, name: "Robert Taylor", address: "987 Birch Court", status: "Searching", progress: 40 },
  { id: 7, name: "Maria Garcia", address: "147 Willow Way", status: "Closing scheduled", progress: 100 },
  { id: 8, name: "James Wilson", address: "258 Spruce Boulevard", status: "Documents pending", progress: 60 },
];

export default function Dashboard() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const router = useRouter();

  return (
    <>
      <div className="flex gap-4">
        <input 
          type="text"
          placeholder="Search..."
          className="search-input-full"
        />
        <button className="btn-primary" onClick={() => setIsDialogOpen(true)}>
          add new
        </button>
      </div>
      <div className="flex gap-6">
        <div className="w-[300px]">
          <div className="text-white font-bold mb-3">Recent Activity</div>
          <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] pl-[16px] pr-[16px] pt-[16px] pb-[16px]">
            <div className="text-[rgb(200,200,200)] text-[13px] space-y-3">
              <div>• Contract uploaded for 123 Oak Street</div>
              <div>• Inspection scheduled - 456 Maple Ave (2pm)</div>
              <div>• Offer accepted - 789 Pine Road</div>
              <div>• Closing documents sent to buyer</div>
              <div>• Earnest money deposit received</div>
              <div>• Title search completed - 321 Elm Dr</div>
            </div>
          </div>
        </div>
        <div className="flex-1">
          <div className="text-white font-bold mb-3">Contract Feed <span className="text-[rgb(100,100,100)]">(23)</span></div>
          <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] overflow-hidden">
            {buyerFeedData.map((buyer, index) => (
              <>
                <div 
                  key={buyer.id} 
                  className="min-h-[74px] w-full pl-[16px] pr-[16px] pt-[16px] pb-[16px] flex flex-row items-center gap-[16px] cursor-pointer hover:bg-[rgb(15,15,15)] transition-colors"
                  onClick={() => router.push(`/buy/${buyer.id}`)}
                >
                  <div 
                    className="h-[100px] border border-[rgb(31,31,31)] rounded-[6px] bg-[rgb(20,20,20)]"
                    style={{ aspectRatio: '725/441', width: 'auto' }}
                  />
                  <div className="flex-1 flex flex-col justify-center">
                    <div className="text-white mb-[12px]" style={{ fontSize: '32px', fontWeight: 600 }}>{buyer.address}</div>
                    <div className="w-full h-[6px] rounded-[9999px] bg-[rgb(31,31,31)] relative">
                      <div 
                        className="absolute top-0 bottom-0 left-0 h-[6px] rounded-[9999px] bg-[oklch(0.717_0.1648_250.794)]"
                        style={{ width: `${buyer.progress}%` }}
                      />
                      <div className={`w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 ${buyer.progress >= 20 ? 'bg-[oklch(0.717_0.1648_250.794)]' : 'bg-[rgb(31,31,31)]'}`} style={{ left: 'calc(20% - 6px)' }}></div>
                      <div className={`w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 ${buyer.progress >= 40 ? 'bg-[oklch(0.717_0.1648_250.794)]' : 'bg-[rgb(31,31,31)]'}`} style={{ left: 'calc(40% - 6px)' }}></div>
                      <div className={`w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 ${buyer.progress >= 60 ? 'bg-[oklch(0.717_0.1648_250.794)]' : 'bg-[rgb(31,31,31)]'}`} style={{ left: 'calc(60% - 6px)' }}></div>
                      <div className={`w-[12px] h-[12px] rounded-[9999px] absolute top-[50%] transform -translate-y-[50%] z-10 ${buyer.progress >= 80 ? 'bg-[oklch(0.717_0.1648_250.794)]' : 'bg-[rgb(31,31,31)]'}`} style={{ left: 'calc(80% - 6px)' }}></div>
                    </div>
                  </div>
                </div>
                {index < buyerFeedData.length - 1 && (
                  <div className="h-[1px] w-full bg-[rgb(41,41,41)]" />
                )}
              </>
            ))}
          </div>
        </div>
      </div>
      
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent onOpenChange={setIsDialogOpen}>
          <DialogHeader>
            <DialogTitle style={{ fontSize: '24px' }}>Add New Prospect</DialogTitle>
            <DialogDescription>
              Choose a way to add a new prospect
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-[24px]">
              <div className="grid grid-cols-2 gap-[16px]">
                <div className="grid gap-[8px]">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input 
                    id="firstName" 
                    placeholder="Enter first name" 
                  />
                </div>
                <div className="grid gap-[8px]">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input 
                    id="lastName" 
                    placeholder="Enter last name" 
                  />
                </div>
              </div>
              <div className="grid gap-[8px]">
                <Label htmlFor="email">Email</Label>
                <Input 
                  id="email" 
                  type="email" 
                  placeholder="m@example.com" 
                />
              </div>
              <div className="grid gap-[8px]">
                <Label htmlFor="phone">Phone Number</Label>
                <Input 
                  id="phone" 
                  type="tel" 
                  placeholder="(555) 123-4567" 
                />
              </div>
            <div className="grid gap-[8px]">
              <Label htmlFor="address">Address</Label>
              <Input 
                id="address" 
                placeholder="123 Main St, City, State 12345" 
              />
            </div>
            <div className="grid gap-[8px]">
              <Label>Attach Emails</Label>
              <div className="flex h-[36px] w-full min-w-0 rounded-[8px] border border-[rgb(39,39,42)] bg-[rgba(39,39,42,0.3)] px-[12px] py-[6px] text-[14px] text-white shadow-sm transition-[color,box-shadow] outline-none">
                
              </div>
            </div>
              <div className="pt-[8px]">
                <button className="w-full h-[36px] bg-white text-black rounded-[8px] text-[14px] font-medium hover:bg-[rgb(244,244,245)] transition-colors">
                  Add Prospect
                </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
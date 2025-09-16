"use client";

import { useState } from "react";

const propertiesData = [
  {
    id: 1,
    address: "456 Maple Avenue",
    price: "$425,000",
    beds: 3,
    baths: 2,
    sqft: "2,100",
    status: "Active",
    clientStatus: "Showing Scheduled",
    showingDate: "Tomorrow at 2:00 PM",
    image: true,
    favorited: true,
    interactions: [
      { type: "favorited", date: "3 days ago" },
      { type: "showing_scheduled", date: "Yesterday" }
    ],
    notes: "Client loves the kitchen, concerned about street noise"
  },
  {
    id: 2,
    address: "789 Pine Road",
    price: "$395,000",
    beds: 3,
    baths: 2,
    sqft: "1,950",
    status: "Active",
    clientStatus: "Offer Submitted",
    offerAmount: "$390,000",
    image: true,
    favorited: true,
    interactions: [
      { type: "favorited", date: "1 week ago" },
      { type: "showing_completed", date: "5 days ago" },
      { type: "second_showing", date: "3 days ago" },
      { type: "offer_submitted", date: "Yesterday" }
    ],
    notes: "Perfect location, client willing to negotiate on price"
  },
  {
    id: 3,
    address: "321 Elm Drive",
    price: "$450,000",
    beds: 4,
    baths: 3,
    sqft: "2,400",
    status: "Active",
    clientStatus: "Showed",
    showingDate: "Dec 10, 2024",
    image: true,
    favorited: false,
    interactions: [
      { type: "showing_completed", date: "Dec 10, 2024" },
      { type: "rejected", date: "Dec 11, 2024", reason: "Over budget" }
    ],
    rejected: true,
    rejectionReason: "Over budget"
  },
  {
    id: 4,
    address: "147 Willow Way",
    price: "$410,000",
    beds: 3,
    baths: 2.5,
    sqft: "2,200",
    status: "Active",
    clientStatus: "Favorited",
    image: true,
    favorited: true,
    interactions: [
      { type: "favorited", date: "Today" },
      { type: "virtual_tour", date: "Today" }
    ],
    notes: "Great school district, client wants to schedule showing"
  },
  {
    id: 5,
    address: "654 Cedar Lane",
    price: "$380,000",
    beds: 3,
    baths: 2,
    sqft: "1,850",
    status: "Pending",
    clientStatus: "Backup Offer",
    offerAmount: "$375,000",
    image: true,
    favorited: true,
    interactions: [
      { type: "showing_completed", date: "1 week ago" },
      { type: "offer_submitted", date: "6 days ago" },
      { type: "backup_position", date: "5 days ago" }
    ],
    notes: "In backup position #2"
  },
  {
    id: 6,
    address: "987 Birch Court",
    price: "$420,000",
    beds: 4,
    baths: 2.5,
    sqft: "2,300",
    status: "Active",
    clientStatus: "Rejected",
    image: true,
    favorited: false,
    interactions: [
      { type: "showing_completed", date: "2 weeks ago" },
      { type: "rejected", date: "2 weeks ago", reason: "Layout not suitable" }
    ],
    rejected: true,
    rejectionReason: "Layout not suitable"
  }
];

export default function ClientProperties({ params }: { params: { id: string } }) {
  const [filterTab, setFilterTab] = useState("All");
  const [compareMode, setCompareMode] = useState(false);
  const [selectedForCompare, setSelectedForCompare] = useState<number[]>([]);

  const getFilteredProperties = () => {
    switch(filterTab) {
      case "Active":
        return propertiesData.filter(p => !p.rejected && p.clientStatus !== "Backup Offer");
      case "Favorites":
        return propertiesData.filter(p => p.favorited);
      case "Showings":
        return propertiesData.filter(p => 
          p.clientStatus === "Showing Scheduled" || 
          p.clientStatus === "Showed" ||
          p.interactions.some(i => i.type.includes("showing"))
        );
      case "Offers":
        return propertiesData.filter(p => 
          p.clientStatus === "Offer Submitted" || 
          p.clientStatus === "Backup Offer"
        );
      case "Rejected":
        return propertiesData.filter(p => p.rejected);
      default:
        return propertiesData;
    }
  };

  const filteredProperties = getFilteredProperties();

  const toggleCompare = (propertyId: number) => {
    setSelectedForCompare(prev => 
      prev.includes(propertyId) 
        ? prev.filter(id => id !== propertyId)
        : [...prev, propertyId]
    );
  };

  return (
    <div className="flex flex-col gap-[24px] w-full max-w-[1400px] mx-auto">
      {/* Header with actions */}
      <div className="flex justify-between items-center">
        <div className="flex gap-[8px]">
          <input 
            type="text"
            placeholder="Search properties..."
            className="search-input"
            style={{ width: "300px" }}
          />
        </div>
        <div className="flex gap-[8px]">
          <button 
            onClick={() => setCompareMode(!compareMode)}
            className={`px-[16px] py-[8px] rounded-[4px] text-[14px] transition-colors ${
              compareMode 
                ? 'bg-[oklch(0.717_0.1648_250.794)] text-black' 
                : 'bg-[rgb(41,41,41)] text-white hover:bg-[rgb(51,51,51)]'
            }`}
          >
            {compareMode ? `Compare (${selectedForCompare.length})` : 'Compare Properties'}
          </button>
          <button className="px-[16px] py-[8px] bg-[rgb(41,41,41)] text-white rounded-[4px] text-[14px] hover:bg-[rgb(51,51,51)] transition-colors">
            Add Property
          </button>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-[8px]">
        {["All", "Active", "Favorites", "Showings", "Offers", "Rejected"].map(tab => (
          <button
            key={tab}
            onClick={() => setFilterTab(tab)}
            className={`px-[12px] py-[4px] rounded-[4px] text-[14px] transition-colors ${
              filterTab === tab 
                ? 'bg-[oklch(0.717_0.1648_250.794)] text-black' 
                : 'bg-[rgb(31,31,31)] text-[rgb(136,136,136)] hover:bg-[rgb(41,41,41)] hover:text-white'
            }`}
          >
            {tab} ({tab === "All" ? propertiesData.length : getFilteredProperties.call({ filterTab: tab }).length})
          </button>
        ))}
      </div>

      {/* Properties grid */}
      <div className="grid grid-cols-2 gap-[16px]">
        {filteredProperties.map(property => (
          <div 
            key={property.id} 
            className={`bg-[rgb(10,10,10)] border rounded-[6px] overflow-hidden hover:border-[rgb(61,61,61)] transition-all ${
              selectedForCompare.includes(property.id) 
                ? 'border-[oklch(0.717_0.1648_250.794)]' 
                : 'border-[rgb(41,41,41)]'
            }`}
          >
            {/* Property image placeholder */}
            <div className="relative">
              <div 
                className="h-[200px] bg-[rgb(20,20,20)] border-b border-[rgb(41,41,41)]"
              />
              {/* Status badge */}
              <div className={`absolute top-[8px] left-[8px] px-[8px] py-[4px] rounded-[4px] text-[12px] font-semibold ${
                property.clientStatus === "Offer Submitted" ? 'bg-[oklch(0.717_0.1648_250.794)] text-black' :
                property.clientStatus === "Showing Scheduled" ? 'bg-[rgb(41,41,41)] text-white' :
                property.clientStatus === "Backup Offer" ? 'bg-[rgb(51,51,51)] text-white' :
                property.rejected ? 'bg-[rgb(31,31,31)] text-[rgb(136,136,136)]' :
                'bg-[rgb(41,41,41)] text-white'
              }`}>
                {property.clientStatus}
              </div>
              {/* Favorite button */}
              <button 
                className={`absolute top-[8px] right-[8px] w-[32px] h-[32px] rounded-full bg-[rgb(20,20,20)] border border-[rgb(41,41,41)] flex items-center justify-center hover:bg-[rgb(31,31,31)] transition-colors ${
                  property.favorited ? 'text-[oklch(0.717_0.1648_250.794)]' : 'text-[rgb(136,136,136)]'
                }`}
              >
                {property.favorited ? '★' : '☆'}
              </button>
              {/* Compare checkbox */}
              {compareMode && (
                <div className="absolute bottom-[8px] left-[8px]">
                  <input 
                    type="checkbox"
                    checked={selectedForCompare.includes(property.id)}
                    onChange={() => toggleCompare(property.id)}
                    className="w-[20px] h-[20px] cursor-pointer"
                  />
                </div>
              )}
            </div>

            {/* Property details */}
            <div className="p-[16px]">
              <div className="flex justify-between items-start mb-[8px]">
                <div>
                  <div className="text-white text-[18px] font-semibold">{property.address}</div>
                  <div className="text-[oklch(0.717_0.1648_250.794)] text-[20px] font-bold">{property.price}</div>
                </div>
              </div>

              <div className="flex gap-[16px] text-[rgb(136,136,136)] text-[14px] mb-[12px]">
                <span>{property.beds} beds</span>
                <span>{property.baths} baths</span>
                <span>{property.sqft} sqft</span>
              </div>

              {/* Special badges */}
              {property.showingDate && !property.rejected && (
                <div className="mb-[12px] p-[8px] bg-[rgb(20,20,20)] rounded-[4px] border border-[rgb(31,31,31)]">
                  <div className="text-[oklch(0.717_0.1648_250.794)] text-[12px] font-semibold">
                    {property.clientStatus === "Showing Scheduled" ? "📅 Showing: " : "Last Shown: "}
                    {property.showingDate}
                  </div>
                </div>
              )}

              {property.offerAmount && (
                <div className="mb-[12px] p-[8px] bg-[rgb(20,20,20)] rounded-[4px] border border-[rgb(31,31,31)]">
                  <div className="text-white text-[12px]">
                    Offer: <span className="font-semibold">{property.offerAmount}</span>
                  </div>
                </div>
              )}

              {property.rejectionReason && (
                <div className="mb-[12px] p-[8px] bg-[rgb(20,20,20)] rounded-[4px] border border-[rgb(31,31,31)]">
                  <div className="text-[rgb(136,136,136)] text-[12px]">
                    Rejected: {property.rejectionReason}
                  </div>
                </div>
              )}

              {/* Notes */}
              {property.notes && !property.rejected && (
                <div className="mb-[12px] text-[rgb(200,200,200)] text-[13px] italic">
                  "{property.notes}"
                </div>
              )}

              {/* Timeline */}
              <div className="border-t border-[rgb(41,41,41)] pt-[12px] mt-[12px]">
                <div className="text-[rgb(136,136,136)] text-[11px] font-semibold mb-[8px]">ACTIVITY</div>
                <div className="space-y-[4px]">
                  {property.interactions.slice(0, 3).map((interaction, idx) => (
                    <div key={idx} className="flex justify-between text-[12px]">
                      <span className="text-[rgb(200,200,200)]">
                        {interaction.type.replace(/_/g, ' ').charAt(0).toUpperCase() + 
                         interaction.type.replace(/_/g, ' ').slice(1)}
                        {interaction.reason && `: ${interaction.reason}`}
                      </span>
                      <span className="text-[rgb(100,100,100)]">{interaction.date}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-[8px] mt-[16px]">
                {!property.rejected && (
                  <>
                    <button className="flex-1 px-[12px] py-[6px] bg-[rgb(41,41,41)] text-white rounded-[4px] text-[12px] hover:bg-[rgb(51,51,51)] transition-colors">
                      Schedule Showing
                    </button>
                    <button className="flex-1 px-[12px] py-[6px] bg-[oklch(0.717_0.1648_250.794)] text-black rounded-[4px] text-[12px] hover:opacity-90 transition-opacity">
                      Make Offer
                    </button>
                  </>
                )}
                {property.rejected && (
                  <button className="flex-1 px-[12px] py-[6px] bg-[rgb(31,31,31)] text-[rgb(136,136,136)] rounded-[4px] text-[12px] hover:bg-[rgb(41,41,41)] hover:text-white transition-colors">
                    Reconsider
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {filteredProperties.length === 0 && (
        <div className="text-center py-[48px] text-[rgb(136,136,136)]">
          No properties found in this category
        </div>
      )}
    </div>
  );
}
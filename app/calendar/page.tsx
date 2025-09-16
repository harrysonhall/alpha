"use client";

import { useState } from "react";

const eventsData = [
  { id: 1, title: "Property showing - 456 Maple Ave", time: "10:00 AM", type: "showing", client: "Michael Chen" },
  { id: 2, title: "Closing - 789 Pine Road", time: "2:00 PM", type: "closing", client: "Emily Rodriguez" },
  { id: 3, title: "Inspection - 654 Cedar Lane", time: "4:00 PM", type: "inspection", client: "Jessica Brown" },
];

const upcomingEvents = [
  { date: "Tomorrow", events: [
    { id: 4, title: "Pre-approval meeting", time: "9:00 AM", type: "meeting", client: "David Kim" },
    { id: 5, title: "Open house - 321 Elm Drive", time: "1:00 PM - 3:00 PM", type: "open-house" },
  ]},
  { date: "Friday, Dec 15", events: [
    { id: 6, title: "Final walkthrough", time: "11:00 AM", type: "walkthrough", client: "Maria Garcia" },
    { id: 7, title: "Closing - 147 Willow Way", time: "3:00 PM", type: "closing", client: "Maria Garcia" },
  ]},
];

export default function Calendar() {
  const [viewMode, setViewMode] = useState<"day" | "week" | "month">("day");
  const [searchTerm, setSearchTerm] = useState("");
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  
  const filteredEvents = eventsData.filter(event =>
    event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (event.client && event.client.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  return (
    <div className="flex flex-col gap-6 w-full max-w-[1400px] mx-auto">
      <div className="flex justify-between items-center">
        <h1 className="text-[24px] font-bold text-white">Calendar</h1>
        <div className="flex gap-2">
          <button className="btn-primary">
            Add Event
          </button>
        </div>
      </div>

      <input 
        type="text"
        placeholder="Search events..."
        className="search-input-full"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <div className="flex gap-2">
        {["day", "week", "month"].map(mode => (
          <button
            key={mode}
            onClick={() => setViewMode(mode as any)}
            className={`px-[12px] py-[4px] rounded-[4px] text-[14px] transition-colors capitalize ${
              viewMode === mode 
                ? 'bg-[oklch(0.717_0.1648_250.794)] text-black' 
                : 'bg-[rgb(31,31,31)] text-[rgb(136,136,136)] hover:bg-[rgb(41,41,41)] hover:text-white'
            }`}
          >
            {mode}
          </button>
        ))}
      </div>

      <div className="flex gap-4">
        <div className="flex-1">
          <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] p-[16px]">
            <div className="text-white font-bold text-[18px] mb-[16px]">Today - {today}</div>
            
            {filteredEvents.length > 0 ? (
              <div className="flex flex-col gap-3">
                {filteredEvents.map(event => (
                  <div key={event.id} className="flex items-start gap-3 p-[12px] bg-[rgb(20,20,20)] rounded-[4px] hover:bg-[rgb(25,25,25)] transition-colors cursor-pointer">
                    <div className="text-[14px] text-[rgb(136,136,136)] min-w-[70px]">{event.time}</div>
                    <div className="flex-1">
                      <div className="text-white text-[14px] font-semibold mb-[2px]">{event.title}</div>
                      {event.client && (
                        <div className="text-[rgb(136,136,136)] text-[12px]">Client: {event.client}</div>
                      )}
                    </div>
                    <div className={`px-[8px] py-[2px] rounded-[4px] text-[11px] ${
                      event.type === 'showing' ? 'bg-[rgb(41,41,41)] text-white' :
                      event.type === 'closing' ? 'bg-[oklch(0.717_0.1648_250.794)] text-black' :
                      event.type === 'inspection' ? 'bg-[rgb(41,41,41)] text-white' :
                      'bg-[rgb(31,31,31)] text-[rgb(136,136,136)]'
                    }`}>
                      {event.type}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-[rgb(136,136,136)] text-[14px]">No events scheduled for today</div>
            )}
          </div>
        </div>

        <div className="w-[350px]">
          <div className="bg-[rgb(10,10,10)] border border-[rgb(41,41,41)] rounded-[6px] p-[16px]">
            <div className="text-white font-bold text-[16px] mb-[16px]">Upcoming Events</div>
            
            {upcomingEvents.map(day => (
              <div key={day.date} className="mb-[16px]">
                <div className="text-[rgb(136,136,136)] text-[12px] font-semibold mb-[8px]">{day.date}</div>
                <div className="flex flex-col gap-2">
                  {day.events.map(event => (
                    <div key={event.id} className="p-[8px] bg-[rgb(20,20,20)] rounded-[4px] hover:bg-[rgb(25,25,25)] transition-colors cursor-pointer">
                      <div className="flex items-center justify-between mb-[2px]">
                        <div className="text-white text-[13px]">{event.title}</div>
                      </div>
                      <div className="text-[rgb(136,136,136)] text-[11px]">{event.time}</div>
                      {event.client && (
                        <div className="text-[rgb(100,100,100)] text-[11px]">{event.client}</div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
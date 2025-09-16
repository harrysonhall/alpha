"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const generalMenuItems = [
  { name: "Dashboard", count: null },
  { name: "Leads", count: 47 },
  { name: "Clients", count: 32 },
  { name: "Contracts", count: 8 },
  { name: "Calendar", count: null },
  { name: "Documents", count: null },
  { name: "Analytics", count: null }
];

const clientMenuItems = [
  { name: "Details", count: null },
  { name: "Timeline", count: null },
  { name: "Properties", count: null },
  { name: "Offers", count: null },
  { name: "Communication", count: null },
  { name: "Documents", count: null }
];

const contractMenuItems = [
  { name: "Overview", count: null },
  { name: "Timeline", count: null },
  { name: "Documents", count: null }
];

const leadMenuItems = [
  { name: "Details", count: null },
  { name: "Communication", count: null }
];

export default function BuyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [hoveredLeft, setHoveredLeft] = useState(0);
  const [hoveredWidth, setHoveredWidth] = useState(0);
  const [isHovering, setIsHovering] = useState(false);
  const [selectedLeft, setSelectedLeft] = useState(0);
  const [selectedWidth, setSelectedWidth] = useState(0);
  const containerRef = useRef(null);
  
  // Check what type of detail page we're on
  const getDetailType = () => {
    const pathSegments = pathname.split('/');
    if (pathSegments.length >= 4 && pathSegments[1] === 'buy') {
      if (pathSegments[2] === 'clients' && /^\d+$/.test(pathSegments[3])) {
        return 'client';
      } else if (pathSegments[2] === 'contracts' && /^\d+$/.test(pathSegments[3])) {
        return 'contract';
      } else if (pathSegments[2] === 'leads' && /^\d+$/.test(pathSegments[3])) {
        return 'lead';
      }
    }
    return null;
  };
  
  const getSelectedMenuItem = () => {
    const pathSegments = pathname.split('/');
    const lastSegment = pathSegments[pathSegments.length - 1];
    
    if (lastSegment === 'buy') {
      return 'dashboard';
    }
    
    // Handle detail routes based on type
    const detailType = getDetailType();
    if (detailType) {
      if (pathSegments.length === 5) {
        return pathSegments[4];
      }
      // Default pages for each type
      if (detailType === 'client') return 'details';
      if (detailType === 'contract') return 'overview';
      if (detailType === 'lead') return 'details';
    }
    
    return lastSegment;
  };
  
  const selectedMenuItem = getSelectedMenuItem();
  
  const detailType = getDetailType();
  const menuItems = detailType === 'client' ? clientMenuItems :
                     detailType === 'contract' ? contractMenuItems :
                     detailType === 'lead' ? leadMenuItems :
                     generalMenuItems;
  
  useEffect(() => {
    if (containerRef.current) {
      const elements = Array.from(containerRef.current.querySelectorAll('[data-tab]'));
      const selectedElement = elements.find(el => {
        const text = el.getAttribute('data-tab-name');
        return text && text.toLowerCase() === selectedMenuItem;
      });
      
      if (selectedElement) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const elementRect = selectedElement.getBoundingClientRect();
        
        setSelectedLeft(elementRect.left - containerRect.left);
        setSelectedWidth(elementRect.width);
      }
    }
  }, [selectedMenuItem]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const elements = document.elementsFromPoint(e.clientX, e.clientY);
    const tabElement = elements.find(el => el.hasAttribute('data-tab'));
    
    if (tabElement && containerRef.current) {
      const containerRect = containerRef.current.getBoundingClientRect();
      const elementRect = tabElement.getBoundingClientRect();
      
      setHoveredLeft(elementRect.left - containerRect.left);
      setHoveredWidth(elementRect.width);
      setIsHovering(true);
    }
  };

  const handleMouseLeave = () => {
    setIsHovering(false);
  };

  return (
    <>
      <div 
        ref={containerRef}
        className="h-[46px] flex items-center pl-[24px] pr-[24px] border-b border-[oklch(1_0_0_/_0.15)] relative"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {isHovering && (
          <div 
            className="absolute h-[30px] bg-[rgb(31,31,31)] rounded-[4px] transition-all duration-200 ease-out"
            style={{
              left: `${hoveredLeft}px`,
              width: `${hoveredWidth}px`,
              top: '50%',
              transform: 'translateY(-50%)',
              pointerEvents: 'none'
            }}
          />
        )}
        <div 
          className="absolute h-[2px] bg-white rounded-[9999px] transition-all duration-200 ease-out"
          style={{
            left: `${selectedLeft + 6}px`,
            width: `${selectedWidth - 12}px`,
            bottom: 0,
            pointerEvents: 'none'
          }}
        />
        {menuItems.map((item) => (
          <div
            key={item.name}
            data-tab
            data-tab-name={item.name}
            className={`pl-[12px] pr-[12px] pt-[6px] pb-[6px] cursor-pointer transition-colors rounded-[4px] relative z-10 ${
              selectedMenuItem === item.name.toLowerCase()
                ? "text-white"
                : "text-[#888] hover:text-white"
            }`}
            onClick={() => {
              if (detailType) {
                const pathSegments = pathname.split('/');
                const entityId = pathSegments[3];
                const entityType = pathSegments[2];
                router.push(`/buy/${entityType}/${entityId}/${item.name.toLowerCase()}`);
              } else {
                router.push(`/buy/${item.name.toLowerCase()}`);
              }
            }}
          >
            <span>{item.name}</span>
            {item.count !== null && (
              <span className="ml-[4px] text-[rgb(100,100,100)]">({item.count})</span>
            )}
          </div>
        ))}
      </div>
      {children}
    </>
  );
}
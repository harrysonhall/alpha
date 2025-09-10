"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

const menuItems = [
  { name: "Overview", count: null },
  { name: "Active", count: 7 },
  { name: "Prospects", count: 19 },
  { name: "Sellers", count: 15 },
  { name: "Listings", count: 24 },
  { name: "Activity", count: null },
  { name: "Storage", count: null },
  { name: "Support", count: null },
  { name: "Settings", count: null }
];

export default function SellLayout({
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
  
  const getSelectedMenuItem = () => {
    const pathSegments = pathname.split('/');
    const lastSegment = pathSegments[pathSegments.length - 1];
    return lastSegment === 'sell' ? 'overview' : lastSegment;
  };
  
  const selectedMenuItem = getSelectedMenuItem();
  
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
              router.push(`/sell/${item.name.toLowerCase()}`);
            }}
          >
            <span>{item.name}</span>
            {item.count !== null && (
              <span className="ml-[4px] text-[rgb(100,100,100)]">({item.count})</span>
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-center pl-[50px] pr-[50px] pt-[34px] pb-[34px]">
        <div className="flex flex-col gap-6 w-full max-w-[1200px]">
          {children}
        </div>
      </div>
    </>
  );
}
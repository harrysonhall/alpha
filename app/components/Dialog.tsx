import React, { useEffect, createContext, useContext } from "react";

const DialogContext = createContext<{ open: boolean; onOpenChange: (open: boolean) => void } | null>(null);

export function Dialog({ open, onOpenChange, children }: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        onOpenChange(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [open, onOpenChange]);

  return (
    <DialogContext.Provider value={{ open, onOpenChange }}>
      <div 
        className="fixed inset-0 z-50"
        style={{
          pointerEvents: open ? 'auto' : 'none'
        }}
      >
        <div
          className="fixed inset-0 bg-black/80 transition-opacity duration-300"
          onClick={() => onOpenChange(false)}
          style={{
            opacity: open ? 1 : 0
          }}
        />
        {children}
      </div>
    </DialogContext.Provider>
  );
}

export function DialogContent({ children, className = "", onOpenChange }: {
  children: React.ReactNode;
  className?: string;
  onOpenChange?: (open: boolean) => void;
}) {
  const context = useContext(DialogContext);
  const isOpen = context?.open || false;
  const handleClose = onOpenChange || context?.onOpenChange;
  
  return (
    <div 
      className={`fixed left-[50%] top-[50%] z-50 w-full max-w-[600px] bg-[rgb(9,9,11)] border border-[rgb(39,39,42)] rounded-[12px] p-[28px] shadow-[0_10px_50px_rgba(0,0,0,0.5)] transition-all duration-300 ${className}`}
      style={{
        opacity: isOpen ? 1 : 0,
        transform: `translateX(-50%) translateY(-50%) scale(${isOpen ? 1 : 0.95})`
      }}
    >
      {handleClose && (
        <button
          onClick={() => handleClose(false)}
          className="absolute right-[16px] top-[16px] rounded-[4px] opacity-70 transition-opacity hover:opacity-100 text-[rgb(136,136,136)] hover:text-white"
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M11.7816 3.21855C11.9772 3.02299 12.2943 3.02299 12.4899 3.21855C12.6854 3.41412 12.6854 3.73122 12.4899 3.92678L8.20711 8.20956L12.4899 12.4924C12.6854 12.6879 12.6854 13.005 12.4899 13.2006C12.2943 13.3961 11.9772 13.3961 11.7816 13.2006L7.49883 8.91778L3.21605 13.2006C3.02049 13.3961 2.70339 13.3961 2.50782 13.2006C2.31226 13.005 2.31226 12.6879 2.50782 12.4924L6.79061 8.20956L2.50782 3.92678C2.31226 3.73122 2.31226 3.41412 2.50782 3.21855C2.70339 3.02299 3.02049 3.02299 3.21605 3.21855L7.49883 7.50134L11.7816 3.21855Z"
              fill="currentColor"
              fillRule="evenodd"
              clipRule="evenodd"
            />
          </svg>
        </button>
      )}
      {children}
    </div>
  );
}

export function DialogHeader({ children, className = "" }: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-[10px] mb-[24px] ${className}`}>
      {children}
    </div>
  );
}

export function DialogTitle({ children, className = "" }: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2 className={`text-[24px] leading-none font-semibold text-white ${className}`}>
      {children}
    </h2>
  );
}

export function DialogDescription({ children, className = "" }: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={`text-[14px] text-[rgb(136,136,136)] ${className}`}>
      {children}
    </p>
  );
}
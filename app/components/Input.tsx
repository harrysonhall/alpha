import React from "react";

export function Input({ className = "", ...props }: React.InputHTMLAttributes<HTMLInputElement> & {
  className?: string;
}) {
  return (
    <input
      className={`
        flex h-[36px] w-full min-w-0 rounded-[8px] border border-[rgb(39,39,42)] 
        bg-[rgba(39,39,42,0.3)] px-[12px] py-[6px] text-[14px] text-white
        placeholder:text-[rgb(113,113,122)] shadow-sm
        transition-[color,box-shadow] outline-none
        focus:border-[rgb(63,63,70)] focus:ring-[3px] focus:ring-[rgb(63,63,70)]/50
        disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50
        ${className}
      `}
      {...props}
    />
  );
}

export function Label({ htmlFor, children, className = "" }: {
  htmlFor?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label
      htmlFor={htmlFor}
      className={`flex items-center gap-[8px] text-[14px] leading-none font-medium select-none text-white ${className}`}
    >
      {children}
    </label>
  );
}
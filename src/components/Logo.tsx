import React from "react";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
  light?: boolean;
}

export default function Logo({ className = "", size = "md", light = false }: LogoProps) {
  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-11 h-11",
    lg: "w-16 h-16",
  };

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Brand Icon */}
      <div className={`shrink-0 ${sizeClasses[size]} relative flex items-center justify-center`}>
        {/* Soft glowing base */}
        <div className="absolute inset-0 bg-brand-primary/5 rounded-2xl blur-md" />
        
        {/* Aesthetic premium brand trademark image */}
        <img
          src="https://www.image2url.com/r2/default/images/1781547665288-65148e72-7636-4f0d-8735-6d5a84838acf.png"
          alt="K Point logo symbol"
          className="w-full h-full object-contain relative z-10"
          referrerPolicy="no-referrer"
        />
      </div>

      <div className="flex flex-col text-left">
        <span className={`font-sans font-extrabold tracking-[0.16em] leading-none ${light ? 'text-white' : 'text-brand-dark-text'} ${size === 'sm' ? 'text-sm' : size === 'md' ? 'text-xl' : 'text-3xl'}`}>
          K POINT
        </span>
        <span className={`font-serif tracking-wider text-brand-gold font-medium italic ${size === 'sm' ? 'text-[9px]' : size === 'md' ? 'text-xs' : 'text-base'} mt-0.5`}>
          Counselling Centre
        </span>
      </div>
    </div>
  );
}

export const DabbaDreamsLogo = ({ className = "", size = "default" }) => {
  const sizes = {
    small: { width: 40, height: 40, text: "text-sm" },
    default: { width: 60, height: 60, text: "text-xl" },
    large: { width: 80, height: 80, text: "text-2xl" }
  };

  const { width, height, text } = sizes[size] || sizes.default;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width={width}
        height={height}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="flex-shrink-0"
      >
        {/* Dabba/Tiffin Box Base */}
        <rect
          x="15"
          y="35"
          width="50"
          height="30"
          rx="4"
          fill="#FF6B35"
          stroke="#D94E1F"
          strokeWidth="2"
        />
        
        {/* Dabba Middle Layer */}
        <rect
          x="15"
          y="25"
          width="50"
          height="12"
          rx="3"
          fill="#FF8C42"
          stroke="#D94E1F"
          strokeWidth="2"
        />
        
        {/* Dabba Lid */}
        <ellipse
          cx="40"
          cy="23"
          rx="26"
          ry="8"
          fill="#FFA500"
          stroke="#D94E1F"
          strokeWidth="2"
        />
        
        {/* Handle */}
        <path
          d="M 33 18 Q 33 13 40 13 Q 47 13 47 18"
          stroke="#D94E1F"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        
        {/* Heart - symbolizing "Dil Se" */}
        <path
          d="M 40 48 C 38 46 35 46 34 48 C 33 50 33 52 40 57 C 47 52 47 50 46 48 C 45 46 42 46 40 48 Z"
          fill="#FFF"
          stroke="#FF6B35"
          strokeWidth="1"
        />
        
        {/* Steam lines (decorative) */}
        <path
          d="M 28 17 Q 28 12 28 10"
          stroke="#FFA500"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M 34 15 Q 34 10 34 8"
          stroke="#FFA500"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M 46 15 Q 46 10 46 8"
          stroke="#FFA500"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M 52 17 Q 52 12 52 10"
          stroke="#FFA500"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.6"
        />
        
        {/* Detail lines on dabba */}
        <line x1="20" y1="30" x2="60" y2="30" stroke="#D94E1F" strokeWidth="0.5" opacity="0.3" />
        <line x1="20" y1="42" x2="60" y2="42" stroke="#D94E1F" strokeWidth="0.5" opacity="0.3" />
        <line x1="20" y1="50" x2="60" y2="50" stroke="#D94E1F" strokeWidth="0.5" opacity="0.3" />
      </svg>
      
      <div className="flex flex-col leading-none">
        <span className={`font-bold text-[#FF6B35] ${text}`}>Dabba Dreams</span>
        <span className="text-xs text-gray-600 italic mt-0.5">Dil Se Dabba ❤️</span>
      </div>
    </div>
  );
};

// Icon-only version
export const DabbaIcon = ({ size = 60 }) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect x="15" y="35" width="50" height="30" rx="4" fill="#FF6B35" stroke="#D94E1F" strokeWidth="2" />
      <rect x="15" y="25" width="50" height="12" rx="3" fill="#FF8C42" stroke="#D94E1F" strokeWidth="2" />
      <ellipse cx="40" cy="23" rx="26" ry="8" fill="#FFA500" stroke="#D94E1F" strokeWidth="2" />
      <path d="M 33 18 Q 33 13 40 13 Q 47 13 47 18" stroke="#D94E1F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      <path d="M 40 48 C 38 46 35 46 34 48 C 33 50 33 52 40 57 C 47 52 47 50 46 48 C 45 46 42 46 40 48 Z" fill="#FFF" stroke="#FF6B35" strokeWidth="1" />
    </svg>
  );
};

export default DabbaDreamsLogo;

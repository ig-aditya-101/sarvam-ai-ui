import { useState } from 'react';

export default function MyButton({ 
  text = "Experience Sarvam", 
  variant = "black", // Options: "black" or "white"
  onClick 
}) {
  const [x, setX] = useState(50);

  // Constants based on the variant
  const isWhite = variant === "white";
  const bgColor = isWhite ? "bg-white" : "bg-[#131313]";
  const textColor = isWhite ? "text-black" : "text-white";
  
  // We change the inner shadow: White shadow for black button, Dark shadow for white button
  const innerShadow = isWhite 
    ? "shadow-[inset_0_0_20px_2px_rgba(0,0,0,0.1)]" 
    : "shadow-[inset_0_0_25px_3px_rgba(255,255,255,0.6)]";

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const horizontal = ((e.clientX - rect.left) / rect.width) * 100;
    setX(100 - horizontal);
  };

  return (
    <button
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setX(50)}
      className={` mr-3 group relative px-4 py-3 ${bgColor} rounded-full overflow-hidden transition-all active:scale-95 ${innerShadow}`}
    >
      {/* THE FIXED GRADIENT LAYER */}
      <span
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[linear-gradient(90deg,#131313_0%,#0A2156_25%,#BED2FF_50%,#FF8717_75%,#131313_100%)] shadow-[inset_0_0_25px_3px_rgba(255,255,255,0.6)]"
        style={{
          backgroundSize: '300% 100%',
          backgroundPosition: `${x}% 0%`,
        }}
        aria-hidden="true"
      />

      {/* THE TEXT LAYER */}
      <span className={`relative z-10 font-medium pointer-events-none transition-colors duration-500 ${textColor} group-hover:text-white`}>
        {text}
      </span>
    </button>
  );
}
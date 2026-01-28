import React from "react";

const Button = ({ text, onClick, className = "" }) => {
  return (
    <button
      onClick={onClick}
      className={`
        px-10 py-2
        
   
        font-medium
        rounded-lg
        bg-[#5856D6]
        text-white
        transition-all
        duration-300
        ${className}
      `}
         style={{
        fontWeight: 500,
        
      }}
    >
      {text}
    </button>
  );
};

export default Button;

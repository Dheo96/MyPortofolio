import React from "react";

const CardTools = ({ tool }) => {
  return (
    <div
      className="flex items-center justify-center md:justify-start 
                 w-[80px] h-[80px] md:w-full md:max-w-[270px] md:h-[90px] 
                 px-4 md:px-6 py-4 gap-0 md:gap-4 
                 rounded-xl border-3 border-black 
                 shadow-[6px_6px_0px_0px_#000] hover:shadow-[2px_3px_0px_0px_#000] 
                 transition-all duration-300"
      style={{ backgroundColor: tool.color }}
    >
      <img src={tool.gambar} alt={tool.nama} className="w-6 h-6 md:w-8 md:h-8" />
      <div className="hidden md:block leading-tight">
        <h3 className="lg:text-sm md:text-[10px] font-bold text-black text-stroke0">{tool.nama}</h3>
        <p className="lg:text-xs md:text-[10px] text-black">{tool.ket}</p>
      </div>
    </div>
  );
};

export default CardTools;

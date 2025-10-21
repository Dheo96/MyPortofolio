import React from "react";

const CardProject = ({ project }) => {
  return (
    <div
      className="flex flex-col items-start gap-6 
               w-full max-w-sm sm:max-w-md lg:max-w-[23.5rem] 
               p-4 sm:p-5 md:p-6 
               rounded-[0.625rem] border-[4px] border-black 
               bg-[#F95A2C] shadow-[10px_10px_0px_0px_#000] 
               hover:shadow-[6px_6px_0px_0px_#000] 
               transition-all duration-300"
    >
      {/* Thumbnail */}
      <img src={project.img} alt={project.jud} className="rounded-md w-full object-cover h-[200px]" />

      {/* Judul dan Deskripsi */}
      <div className="w-full text-left">
        <h2 className="font-bold use-IBM text-xl">{project.jud}</h2>
        <p className="text-sm leading-relaxed break-words">{project.des}</p>
      </div>

      {/* Stack Icons */}
      <div className="flex flex-wrap gap-3">
        {project.app.map((icon, index) => (
          <div
            key={index}
            className="w-10 h-10 rounded-md border-2 border-black 
                       flex items-center justify-center 
                       bg-[#FFFCDC] shadow-[3px_3px_0px_0px_#000] 
                       hover:shadow-[1px_1px_0px_0px_#000] transition-all"
          >
            <img src={icon} alt="tech" className="w-5 h-5" />
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <button
        className="bg-[#D8FF38] use-IBM text-black font-bold text-sm py-2 px-4 
                   w-full max-w-xs mx-auto
                   rounded-md border-2 border-black shadow-[3px_3px_0px_0px_#000] 
                   hover:shadow-[1px_1px_0px_0px_#000] transition-all"
      >
        See Full Project
      </button>
    </div>
  );
};

export default CardProject;

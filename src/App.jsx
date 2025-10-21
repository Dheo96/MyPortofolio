import React, { useState, useEffect } from "react";
import { listTools, toolColors, listProjects } from "./data";
import CardTools from "./CardTools";
import CardProject from "./CardProject";

function App() {
  const [cols, setCols] = useState(3);

  useEffect(() => {
    const updateCols = () => {
      const width = window.innerWidth;
      if (width >= 1024) setCols(4); // lg
      else setCols(3); // md dan sm
    };
    updateCols();
    window.addEventListener("resize", updateCols);
    return () => window.removeEventListener("resize", updateCols);
  }, []);

  return (
    <>
      {/* Hero Section Start */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-10 px-6 md:px-10 lg:px-20 pt-10 lg:pt-20" id="home">
        <div className="w-full sm:w-1/2">
          <div className="max-w-xl mx-auto sm:mx-0">
            <div className="w-fit px-4 py-2 text-xs sm:text-sm lg:text-base rounded-full border border-black bg-[#f95a2c] shadow-[4px_5px_0px_0px_#000] use-IBM text-white text-center">mY Portofolio</div>
            <h1 className="text-3xl sm:text-4xl md:text-3xl lg:text-6xl xl:text-7xl font-bold text-stroke3 mt-4 leading-tight">
              Hi, i'm a <span className="color_Y text-stroke3Y">UI/UX</span> Designer
            </h1>
            <p className="mt-4 md:text-xs lg:text-xl text-gray-800">Computer Science Major without Code for 3 years, but I’ve experienced on Design working for 4 years. I DO CODE BTW.</p>
            <div className="mt-6 flex flex-col sm:flex-row gap-4 sm:gap-6">
              <a
                href="#"
                className="group flex w-full sm:w-48 h-12 justify-center items-center rounded-xl bg-[#D8FF4A] border-2 border-black text-base use-IBM text-black shadow-[6px_7px_0px_0px_#000] hover:shadow-[3px_4px_0px_0px_#000] transition-all duration-300"
              >
                Download CV
              </a>
              <a
                href="#"
                className="group flex w-full sm:w-48 h-12 justify-center items-center rounded-xl bg-[#1947E5] border-2 border-black text-base use-IBM text-white shadow-[6px_7px_0px_0px_#000] hover:shadow-[3px_4px_0px_0px_#000] transition-all duration-300"
              >
                See Project
              </a>
            </div>
          </div>
        </div>

        {/* GAMBAR */}
        <div className="w-full sm:w-1/2 flex justify-center">
          <img src="/assets/hero.png" alt="Hero image" className="w-3/4 sm:w-[300px] md:w-[350px] lg:w-[450px]" />
        </div>
      </div>
      {/* Hero Section End */}

      {/* Tools Section Start */}
      <div className="flex flex-col items-center pt-20 sm:pt-28 px-6 md:px-10 lg:px-20" id="tools">
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold mb-1 text-stroke2">Tech & Tools</h1>
          <p className="text-base sm:text-lg text-gray-800">There is a tools</p>
        </div>

        <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6 md:gap-7 lg:gap-8 w-full max-w-[1200px]">
          {listTools.map((tool, index) => {
            const row = Math.floor(index / cols);
            const col = index % cols;
            const zigzagColors = row % 2 === 0 ? toolColors : [...toolColors].reverse();
            const color = zigzagColors[col % toolColors.length];

            return <CardTools key={tool.id} tool={{ ...tool, color }} />;
          })}
        </div>
      </div>
      {/* Tools Section End */}

      {/* Project Section Start */}
      <div className="flex flex-col items-center pt-20 sm:pt-28 px-6 md:px-10 lg:px-20" id="projects">
        <div className="text-center mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold mb-1 text-stroke2">Project</h1>
          <p className="text-base sm:text-lg text-gray-800">There is a result of work or project I do</p>
        </div>

        {/* Grid Project */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full max-w-[1200px]">
          {listProjects.map((project) => (
            <CardProject key={project.id} project={project} />
          ))}
        </div>
      </div>
      {/* Project Section End */}
    </>
  );
}

export default App;

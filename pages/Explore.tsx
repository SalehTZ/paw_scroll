import React from "react";
import { EXPLORE_IMAGES } from "../mockData";

export const Explore: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen pb-24">
      {/* Search Header */}
      <div className="sticky top-0 z-20 bg-background-light/95 backdrop-blur-md px-4 pt-4 pb-2">
        <div className="relative flex items-center h-12 w-full rounded-full bg-white shadow-sm group focus-within:ring-2 ring-primary/20">
          <div className="flex h-full w-12 items-center justify-center text-text-muted group-focus-within:text-primary">
            <span className="material-symbols-outlined">search</span>
          </div>
          <input
            type="text"
            placeholder="Search"
            className="h-full w-full bg-transparent pr-4 text-text-main placeholder-text-muted outline-none"
          />
        </div>
      </div>

      {/* Mosaic Grid */}
      <div className="grid grid-cols-3 gap-1 p-2 auto-rows-[120px]">
         {/* Custom manually arranged grid to match masonry look somewhat */}
        <div className="col-span-2 row-span-2 rounded-xl overflow-hidden">
             <img src={EXPLORE_IMAGES[0]} className="w-full h-full object-cover" alt="Explore 1"/>
        </div>
        <div className="rounded-xl overflow-hidden">
             <img src={EXPLORE_IMAGES[1]} className="w-full h-full object-cover" alt="Explore 2"/>
        </div>
        <div className="rounded-xl overflow-hidden">
             <img src={EXPLORE_IMAGES[2]} className="w-full h-full object-cover" alt="Explore 3"/>
        </div>
        <div className="rounded-xl overflow-hidden">
             <img src={EXPLORE_IMAGES[3]} className="w-full h-full object-cover" alt="Explore 4"/>
        </div>
        <div className="rounded-xl overflow-hidden">
             <img src={EXPLORE_IMAGES[4]} className="w-full h-full object-cover" alt="Explore 5"/>
        </div>
        <div className="col-span-2 row-span-2 rounded-xl overflow-hidden">
             <img src={EXPLORE_IMAGES[5]} className="w-full h-full object-cover" alt="Explore 6"/>
        </div>
        <div className="rounded-xl overflow-hidden">
             <img src={EXPLORE_IMAGES[6]} className="w-full h-full object-cover" alt="Explore 7"/>
        </div>
         <div className="rounded-xl overflow-hidden">
             <img src={EXPLORE_IMAGES[7]} className="w-full h-full object-cover" alt="Explore 8"/>
        </div>
        {EXPLORE_IMAGES.slice(0, 6).map((img, i) => (
             <div key={i} className="rounded-xl overflow-hidden">
             <img src={img} className="w-full h-full object-cover" alt={`Explore More ${i}`}/>
        </div>
        ))}
      </div>
    </div>
  );
};

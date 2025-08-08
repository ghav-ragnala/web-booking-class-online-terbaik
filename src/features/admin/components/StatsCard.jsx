import React from "react";

/**
 * Komponen kartu statistik yang dapat digunakan kembali.
 *
 * @param {object} props 
 * @param {string} props.title 
 * @param {number|string} props.value
 * @param {React.ReactNode} props.icon 
 * @param {string} props.color 
 */
const StatsCard = ({ title, value, icon, color }) => {
  return (
    <div
      className={`
        flex items-center p-6 min-h-[120px] w-full 
        rounded-2xl border shadow-md
        transition-all duration-300 ease-in-out
        hover:shadow-xl hover:scale-[1.02]
        ${color}
      `}
    >

      <div className="text-3xl mr-5 flex-shrink-0">
        {icon}
      </div>
      
      <div className="flex flex-col">
        <h4 className="text-sm font-medium">
          {title}
        </h4>
        <p className="text-3xl font-bold mt-1">
          {value}
        </p>
      </div>
    </div>
  );
};

export default StatsCard;

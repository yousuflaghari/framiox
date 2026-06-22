import React from "react";

const Card = ({ title, subtitle, image, bgColor }) => {
  return (
    <div
      className={`rounded-xl h-44 w-[160px] overflow-hidden shadow-lg ${bgColor}`}
    >
      {image ? (
        <div
          className="h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${image})` }}
        />
      ) : (
        <div className="p-3 text-white font-bold text-xs">
          <h3>{title}</h3>
          {subtitle && <p className="text-[10px] opacity-70">{subtitle}</p>}
        </div>
      )}
    </div>
  );
};

export default Card;

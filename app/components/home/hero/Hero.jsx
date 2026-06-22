import React from "react";
import Card from "./Card";
import { column1, column2, column3 } from "./cardData";

const Hero = () => {
  return (
    <section className="bg-[#00c4a0] min-h-[85vh] grid grid-cols-12 px-10 overflow-hidden">
      {/* LEFT */}
      <div className="col-span-5 text-white">
        <h1 className="text-6xl font-bold">Show Up</h1>
      </div>

      {/* RIGHT */}
      <div className="col-span-7 relative overflow-hidden h-[550px]">
        <div className="grid grid-cols-3 rotate-[-12deg] gap-3 absolute w-[90%] right-0 h-[700px]">
          {/* COLUMN 1 */}
          <div className="overflow-hidden">
            <div className="flex flex-col gap-3 animate-marquee-up">
              {[...column1, ...column1].map((card, i) => (
                <Card key={i} {...card} />
              ))}
            </div>
          </div>

          {/* COLUMN 2 */}
          <div className="overflow-hidden">
            <div className="flex flex-col gap-3 animate-marquee-down">
              {[...column2, ...column2].map((card, i) => (
                <Card key={i} {...card} />
              ))}
            </div>
          </div>

          {/* COLUMN 3 */}
          <div className="overflow-hidden">
            <div className="flex flex-col gap-3 animate-marquee-up">
              {[...column3, ...column3].map((card, i) => (
                <Card key={i} {...card} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

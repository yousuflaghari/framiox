import React from "react";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="bg-[#00c4a0] min-h-[85vh] px-6 lg:px-16 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center overflow-hidden font-sans relative">
      {/* LEFT SIDE */}
      <div className="lg:col-span-5 text-white z-10">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-tight tracking-tight">
          Give your <br />
          people a way <br />
          to <span className="text-[#e2f952] italic font-serif">show up</span>
        </h1>

        <p className="mt-8 text-lg lg:text-xl text-white/90 max-w-md font-medium">
          Create a visual campaign. Share one link. Your supporters add their
          photo and post it everywhere.
        </p>

        <div className="mt-10 flex gap-4">
          <Link href="/campaign">
            <button className="bg-[#fbee53] text-black font-bold px-8 py-4 rounded-full">
              + Start a Campaign
            </button>
          </Link>
          <button className="bg-white text-black font-bold px-8 py-4 rounded-full">
            How It Works
          </button>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="lg:col-span-7 relative h-[550px] overflow-hidden">
        <div className="absolute -right-10 w-[90%] h-[700px] rotate-[-12deg] grid grid-cols-3 gap-3">
          {/* ================= COLUMN 1 UP ================= */}
          <div className="overflow-hidden h-full">
            <div className="flex flex-col gap-3 animate-marquee-up">
              {/* DUPLICATED SET */}
              {[1, 2].map((_, i) => (
                <React.Fragment key={i}>
                  <Card1 />
                  <Card2 />
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* ================= COLUMN 2 DOWN ================= */}
          <div className="overflow-hidden h-full">
            <div className="flex flex-col gap-3 animate-marquee-down">
              {[1, 2].map((_, i) => (
                <React.Fragment key={i}>
                  <Card3 />
                  <Card4 />
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* ================= COLUMN 3 UP ================= */}
          <div className="overflow-hidden h-full">
            <div className="flex flex-col gap-3 animate-marquee-up">
              {[1, 2].map((_, i) => (
                <React.Fragment key={i}>
                  <Card5 />
                  <Card6 />
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

/* ================= CARDS ================= */

const Card1 = () => (
  <div className="bg-zinc-800 rounded-xl h-44 w-[160px] overflow-hidden border-4 border-white">
    <div className="text-xs p-2 text-white bg-zinc-700">Tech Summit 2026</div>
  </div>
);

const Card2 = () => (
  <div className="bg-blue-600 text-white rounded-xl h-44 w-[160px] p-3 border-4 border-white">
    JOIN THE FUTURE DEVELOPERS
  </div>
);

const Card3 = () => (
  <div className="bg-yellow-300 rounded-xl h-44 w-[160px] p-3 border-4 border-white">
    STARSTRUCK
  </div>
);

const Card4 = () => (
  <div className="bg-purple-600 text-white rounded-xl h-44 w-[160px] p-3 border-4 border-white">
    DESIGN SHIFT
  </div>
);

const Card5 = () => (
  <div className="bg-black text-white rounded-xl h-44 w-[160px] p-3 border-4 border-white">
    PULSE FEST
  </div>
);

const Card6 = () => (
  <div className="bg-orange-500 text-white rounded-xl h-44 w-[160px] p-3 border-4 border-white">
    BOOK EXPO
  </div>
);

import React from "react";

const App = () => {
  return (
    <>
      {/* ========== PAGE WRAPPER (ADDED FOR FIXED LAYOUT) ========== */}
      <div className="min-h-screen flex flex-col relative">

        {/* ================= FIXED HEADER ================= */}
        <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-md">
          <div className="heading-section text-3xl sm:text-4xl md:text-5xl lg:text-5xl px-2 text-center md:text-left">
            <span className="uppercase font-extrabold">Full-Stack </span>
            <span className="uppercase font-extrabold bg-gradient-to-t from-black/100 to-gray-300 bg-clip-text text-transparent">MERN </span>
            <span className="uppercase font-extrabold">Developer</span>
            <br />
            <span className="uppercase font-extrabold bg-gradient-to-t from-black/100 to-gray-300 bg-clip-text text-transparent">
              based in{" "}
            </span>
            <span className="uppercase font-extrabold">pakistan</span>
          </div>
        </div>

        {/* ================= MAIN CONTENT (FLEX-1) ================= */}
        <div className="flex-1 flex items-center justify-center">
          <div className="main-section relative h-auto md:h-[72vh] mt-8 md:mt-2 flex flex-col items-center md:block">

            {/* === IMAGE + TITLE BLOCK === */}
            <div className="titled-section w-[90%] sm:w-[350px] md:w-xs mx-auto py-6 sm:py-10">
              <div className="name-section bg-black text-white mb-0.5 text-xs sm:text-sm px-1 flex justify-between">
                <div className="fname uppercase font-semibold">Asad</div>
                <div className="lname uppercase font-semibold">Khan</div>
              </div>

              <div className="banner-section">
                <img
                  src="./Asad.jpeg"
                  alt="Asad Khan"
                  className="w-full h-auto object-cover"
                />
              </div>

              <div className="name-section bg-black text-white mt-0.5 text-center overflow-hidden">
                <div className="fname uppercase font-semibold transform translate-y-0 hover:-translate-y-full transition-all duration-300 ease-out cursor-pointer">
                  Apexion
                </div>
              </div>
            </div>

            {/* === DESCRIPTION === */}
            <div className="description-area w-[90%] sm:w-[80%] justify-self-center md:w-3xl text-center mx-auto md:absolute md:top-36">
              <p className="font-extrabold uppercase text-base sm:text-lg md:text-xl leading-relaxed sm:leading-relaxed md:leading-normal">
                A proven leader and{" "}
                <span className="bg-gradient-to-t from-black/100 to-gray-300 bg-clip-text text-transparent">
                  dedicated Certified Trainer Apte
                </span>
                ch Pakistan, blending advanced technical{" "}
                <span className="bg-gradient-to-t from-black/100 to-gray-300 bg-clip-text text-transparent">
                  expertise with pedagogical s
                </span>
                kill. As the Managing Director at{" "}
                <a className="underline" href="https://apexion.space/" target="_blank">
                  {" "}
                  Apexion Ltd{" "}
                </a>
                <span className="bg-gradient-to-t from-black/100 to-gray-300 bg-clip-text text-transparent">
                  and an Associate Faculty Mem
                </span>
                ber at Aptech SFC, I drive organizational strate
                <span className="bg-gradient-to-t from-black/100 to-gray-300 bg-clip-text text-transparent">
                  gy while actively mentoring
                </span>
                the next generation of developers in cutti
                <span className="bg-gradient-to-t from-black/100 to-gray-300 bg-clip-text text-transparent">
                  ng-edge technologies like ME
                </span>
                RN and PHP Laravel.
              </p>
            </div>

          </div>
        </div>

        {/* ================= FIXED FOOTER ================= */}
        <div className="sticky bottom-0 z-20 bg-white/90 backdrop-blur-md">
          <div className="footer-section flex flex-col sm:flex-row justify-between items-center gap-4 sm:gap-0 mt-6 px-2 text-center sm:text-left">
            <div className="call-section uppercase text-sm sm:text-base">
              (available for projects) ──{" "}
              <a
                href="https://cal.com/asadkhan" target="_blank"
                className="underline"
              >
                book a free call
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-1">
              <div className="text-sm sm:text-base">(full portfolio)</div>
              <div className="uppercase bg-gradient-to-t from-black/100 to-gray-300 bg-clip-text text-transparent font-extrabold text-3xl sm:text-4xl md:text-5xl">
                coming soon
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default App;

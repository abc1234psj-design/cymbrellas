import { useEffect, useState } from "react";

import logo from "../assets/logo.svg";

const Hero = () => {
  const [showBg, setShowBg] = useState(false);
  const [showLogo, setShowLogo] = useState(false);
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    // 1. Blue background appears after 500ms
    const bgTimer = window.setTimeout(() => {
      setShowBg(true);
    }, 500);

    // 2. Logo appears after 1 sec (1000ms)
    const logoTimer = window.setTimeout(() => {
      setShowLogo(true);
    }, 1000);

    // 3. Text & Stats appear after 2 sec (2000ms - 1 sec after logo)
    const textTimer = window.setTimeout(() => {
      setShowText(true);
    }, 2000);

    return () => {
      window.clearTimeout(bgTimer);
      window.clearTimeout(logoTimer);
      window.clearTimeout(textTimer);
    };
  }, []);

  return (
    <section
      id="home"
      className="
        min-h-screen
        flex
        items-center
        pt-[132px]
        relative
        overflow-hidden
      "
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/video3.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="absolute inset-0 bg-[#0A1B4D]/55" />

      {/* Light blue background for the left 50% (desktop only) */}
      <div
        className={`
          hidden
          lg:block
          absolute
          top-0
          left-0
          w-1/2
          h-full
          bg-[#0FB4F5]
          transition-all
          duration-1000
          ease-out
          ${showBg ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}
        `}
      />

      {/* Desktop Logo Container - Centered in left 50% */}
      <div
        className={`
          hidden
          lg:flex
          absolute
          top-0
          left-0
          w-1/2
          h-full
          items-center
          justify-center
          z-20
          transition-all
          duration-1000
          ease-out
          ${showLogo ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
        `}
      >
        <div className="w-full max-w-[850px] px-12 flex flex-col items-center">
          <img
            src={logo}
            alt="Cymbrellas Logo"
            className="w-full max-h-[500px] object-contain object-center mx-auto drop-shadow-[0_10px_35px_rgba(0,0,0,0.35)]"
          />
          <div className="text-center mt-1">
            <p className="text-white text-4xl md:text-5xl font-script tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
              Baking with Hearts
            </p>
            <p className="text-white text-sm md:text-base font-subheading tracking-[0.2em] mt-3 font-semibold uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
              NASHIK&apos;S MOST TRUSTED VEG CAKE BRAND.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-[1400px] mx-auto px-6 w-full relative z-10">
        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-16">
          
          {/* Mobile Logo (Visible on mobile only, in normal flow) */}
          <div
            className={`
              lg:hidden
              w-full
              flex
              flex-col
              items-center
              justify-center
              transition-all
              duration-1000
              ease-out
              ${showLogo ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
            `}
          >
            <img
              src={logo}
              alt="Cymbrellas Logo"
              className="w-full max-w-[320px] object-contain object-center mx-auto drop-shadow-[0_10px_35px_rgba(0,0,0,0.35)]"
            />
            <div className="text-center mt-1">
              <p className="text-white text-3xl font-script tracking-wide drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
                Baking with Hearts
              </p>
              <p className="text-white text-[10px] sm:text-xs font-subheading tracking-[0.15em] mt-2 font-semibold uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.4)]">
                NASHIK&apos;S MOST TRUSTED VEG CAKE BRAND.
              </p>
            </div>
          </div>

          {/* Desktop spacer to hold layout (empty div on desktop, hidden on mobile) */}
          <div className="hidden lg:block lg:w-1/2 lg:min-h-[calc(100vh-132px)] invisible pointer-events-none" />

          <div
            className={`
              w-full
              lg:w-1/2
              text-center
              lg:text-left
              flex
              flex-col
              items-center
              lg:items-start
              transition-all
              duration-1000
              ease-out
              ${showText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
            `}
          >
            <h1 className="hidden lg:block text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight drop-shadow-[0_4px_16px_rgba(0,0,0,0.35)]">
              Handcrafted Cakes For Every Celebration
            </h1>

            <div className="hidden lg:block mt-7 h-[10px] w-[96px] rounded-full bg-[#ff7600] border-[2px] border-black" />

            <p className="hidden lg:block text-white/90 text-base md:text-lg leading-relaxed mt-8 max-w-[650px] drop-shadow-[0_3px_12px_rgba(0,0,0,0.25)]">
              At Cymbrella&apos;s The Bake Town, every cake is crafted to turn special moments into lasting memories.
              Made with carefully selected ingredients, rich flavors, and a commitment to quality,
              our creations blend premium craftsmanship with irresistible taste.
              From elegant celebration cakes to delightful everyday treats,
              we deliver freshness, purity, and indulgence in every slice, because every occasion deserves something truly exceptional.
            </p>

            <div className="hidden lg:block mt-10">
              <div className="inline-flex items-center gap-3 bg-white/15 backdrop-blur-md px-6 py-3 rounded-full border border-white/20">
                <span className="w-3 h-3 rounded-full bg-green-400" />
                <span className="text-white font-medium">
                  Serving Nashik Since 2019
                </span>
              </div>
            </div>

            <div className="mt-8 lg:mt-14 mb-8 bg-white/95 rounded-full px-8 py-6 shadow-[0_10px_30px_rgba(0,0,0,0.16)] w-full max-w-[680px]">
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-[#ff7600] text-3xl md:text-4xl lg:text-5xl font-bold leading-none">
                    25k+
                  </div>
                  <div className="mt-2 text-[#6b7280] text-sm md:text-base lg:text-lg">
                    Customised Cakes Delivered
                  </div>
                </div>

                <div>
                  <div className="text-[#ff7600] text-3xl md:text-4xl lg:text-5xl font-bold leading-none">
                    4.5
                  </div>
                  <div className="mt-2 text-[#6b7280] text-sm md:text-base lg:text-lg">
                    Customer Rating
                  </div>
                </div>

                <div>
                  <div className="text-[#ff7600] text-3xl md:text-4xl lg:text-5xl font-bold leading-none">
                    6+
                  </div>
                  <div className="mt-2 text-[#6b7280] text-sm md:text-base lg:text-lg">
                    Years Experience
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

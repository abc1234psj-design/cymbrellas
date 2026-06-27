import { useEffect, useState, useRef } from "react";
import { FaBirthdayCake } from "react-icons/fa";

export default function Customize({
  openCustomizeModal,
}) {
  const [showText, setShowText] = useState(false);
  const [showButton, setShowButton] = useState(false);
  const [inView, setInView] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!inView) return;

    const textTimer = window.setTimeout(() => {
      setShowText(true);
    }, 2000);

    const buttonTimer = window.setTimeout(() => {
      setShowButton(true);
    }, 1000);

    return () => {
      window.clearTimeout(textTimer);
      window.clearTimeout(buttonTimer);
    };
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      id="customize"
      className="relative overflow-hidden py-28 px-6 min-h-[720px] flex items-center rounded-3xl md:rounded-[40px] border-4 border-[#1D2740] mx-4 sm:mx-6 lg:mx-12 xl:mx-20 my-16 shadow-[8px_8px_0px_#1D2740]"
    >
      <video
        className="absolute inset-0 h-full w-full object-cover"
        src="/video2.mp4"
        autoPlay
        muted
        loop
        playsInline
      />

      <div className="relative max-w-[1200px] mx-auto w-full">
        <div className="text-center md:text-left max-w-xl mx-auto md:mx-0">
          <div
            className={`
              transition-all
              duration-1000
              ease-out
              ${showText ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
            `}
          >
            <h2 className="text-5xl font-bold text-black md:text-white">
              Custom Cakes
            </h2>

            <p className="text-black md:text-white/90 mt-6 text-lg max-w-2xl lg:mx-0 mx-auto">
              Have a unique idea in mind?<br></br> 
              Let us create a cake designed<br></br>
              specifically for your celebration.
            </p>
          </div>

          <div
            className={`
              transition-all
              duration-1000
              ease-out
              ${showButton ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}
            `}
          >
            <button
              onClick={openCustomizeModal}
              className="
                mt-10
                inline-flex
                items-center
                gap-2
                bg-orange-500
                text-white
                px-4
                py-2.5
                rounded-2xl
                font-extrabold
                text-[13px]
                uppercase
                border-2
                border-[#1D2740]
                shadow-[4px_4px_0px_#1D2740]
                hover:translate-x-[1px]
                hover:translate-y-[1px]
                hover:shadow-[3px_3px_0px_#1D2740]
                transition-all
              "
            >
              <FaBirthdayCake size={12} />
              Let's Customize
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

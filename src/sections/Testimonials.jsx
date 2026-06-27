import { useState, useEffect } from "react";
import {
  FaStar,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa";

import test1 from "../assets/testimonials/test1.webp";
import test2 from "../assets/testimonials/test2.webp";
import test3 from "../assets/testimonials/test3.webp";
import test4 from "../assets/testimonials/test4.webp";
import test5 from "../assets/testimonials/test5.webp";
import test6 from "../assets/testimonials/test6.webp";


const testimonialsData = [
  {
    id: 1,
    name: "Neha R.",
    text: "Thank you so much for making exactly what we imagined! The cake was beautiful and tasted amazing.",
    title: "Birthday Cake Order",
    image: test1,
  },
  {
    id: 2,
    name: "Priya S.",
    text: "The cake looked even better than the picture. Everyone at the party loved it. Thank you for making the celebration so special!",
    title: "Birthday Cake Order",
    image: test2,
  },
  {
    id: 3,
    name: "Karan M.",
    text: "Super fresh, very tasty and delivered right on time. Will surely order again for our next celebration!",
    title: "Anniversary Cake Order",
    image: test3,
  },
  {
    id: 4,
    name: "Simran K.",
    text: "From ordering to delivery, everything was seamless. High quality ingredients and wonderful customer service.",
    title: "Engagement Cake Order",
    image: test4,
  },
  {
    id: 5,
    name: "Rohan D.",
    text: "Our anniversary tier cake was perfect. Not too sweet, incredibly moist, and delivered right on time.",
    title: "Anniversary Cake Order",
    image: test5,
  },
  {
    id: 6,
    name: "Aarav S.",
    text: "Stunning decoration and premium taste. Cymbrellas is now our go-to shop for all celebrations!",
    title: "Special Cake Order",
    image: test6,
  },
];

// Triplicate the data so we can loop infinitely forward and backward without displaying empty spaces
const loopTestimonials = [
  ...testimonialsData,
  ...testimonialsData,
  ...testimonialsData,
];

export default function Testimonials() {
  // Start at the middle set of testimonials
  const [currentIndex, setCurrentIndex] = useState(testimonialsData.length);
  const [transitionDuration, setTransitionDuration] = useState(700);
  const [windowWidth, setWindowWidth] = useState(1280);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handlePrev = () => {
    setTransitionDuration(700);
    setCurrentIndex((prev) => prev - 1);
  };

  const handleNext = () => {
    setTransitionDuration(700);
    setCurrentIndex((prev) => prev + 1);
  };

  const handleTransitionEnd = () => {
    // If we've scrolled past the middle set (forward), reset to middle set
    if (currentIndex >= 2 * testimonialsData.length) {
      setTransitionDuration(0); // Disable animation for the jump
      setCurrentIndex(currentIndex - testimonialsData.length);
    }
    // If we've scrolled before the middle set (backward), reset to middle set
    else if (currentIndex < testimonialsData.length) {
      setTransitionDuration(0); // Disable animation for the jump
      setCurrentIndex(currentIndex + testimonialsData.length);
    }
  };

  const getTranslateX = () => {
    const gap = 32; // gap-8 in Tailwind is 32px
    if (windowWidth < 1024) {
      const cardWidth = windowWidth < 640 ? 290 : 340;
      const centerOffset = currentIndex * (cardWidth + gap) + cardWidth / 2;
      return `translateX(calc(50% - ${centerOffset}px))`;
    } else {
      const cardWidth = 320;
      const activeWidth = 650;
      const centerOffset = currentIndex * (cardWidth + gap) + activeWidth / 2;
      return `translateX(calc(50% - ${centerOffset}px))`;
    }
  };

  return (
    <section
      id="testimonials"
      className="bg-white py-24 px-6 overflow-hidden relative"
    >
      {/* Decorative background shapes */}
      <div className="absolute top-12 left-8 text-[#0FB4F5]/10 hidden md:block select-none pointer-events-none">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" className="transform rotate-12">
          <path d="M20,50 Q40,20 60,50 T100,50" stroke="currentColor" strokeWidth="4" fill="none" />
        </svg>
      </div>
      <div className="absolute bottom-16 right-12 text-orange-500/10 hidden md:block select-none pointer-events-none">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
          <circle cx="20" cy="20" r="6" fill="currentColor" />
          <circle cx="50" cy="20" r="6" fill="currentColor" />
          <circle cx="20" cy="50" r="6" fill="currentColor" />
        </svg>
      </div>

      <div className="max-w-[1280px] mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10">
          <span className="inline-block rounded-full border border-[#1D2740] bg-[#0FB4F5] px-5 py-2 text-xs font-semibold tracking-[0.35em] text-white shadow-[3px_3px_0px_#1D2740]">
            SWEET WORDS
          </span>

          <h2 className="mt-5 text-4xl sm:text-5xl font-extrabold text-[#1D2740]">
            Loved by Our Customers
          </h2>

          {/* Rating Subheading */}
          <div className="mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <FaStar key={i} className="text-orange-500 text-xl" />
              ))}
            </div>
            <span className="text-[#6F768A] text-lg font-medium">
              4.9 / 5 from 1,200+ celebrations
            </span>
          </div>
        </div>

      </div>

      {/* Carousel Slider Row Container - full width to prevent card clipping */}
      <div className="relative w-full -mx-6 px-6 mt-10">
        {/* Left Navigation Chevron */}
        <button
          onClick={handlePrev}
          className="absolute left-4 sm:left-6 lg:left-16 top-1/2 -translate-y-1/2 z-20 p-3.5 rounded-full border-2 border-[#1D2740] bg-[#0FB4F5] text-white shadow-[3px_3px_0px_#1D2740] hover:-translate-x-0.5 hover:-translate-y-[calc(50%+2px)] active:translate-y-[-50%] transition-transform cursor-pointer flex items-center justify-center"
          aria-label="Previous Testimonial"
        >
          <FaChevronLeft size={14} />
        </button>

        {/* Wrapper */}
        <div className="overflow-hidden py-6">
          <div
            className="flex gap-8 items-center"
            style={{
              transform: getTranslateX(),
              transition: transitionDuration > 0 ? `transform ${transitionDuration}ms cubic-bezier(0.4, 0, 0.2, 1)` : "none",
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {loopTestimonials.map((item, index) => {
              const active = index === currentIndex;
              return (
                <TestimonialCard
                  key={`${item.id}-${index}`}
                  item={item}
                  active={active}
                />
              );
            })}
          </div>
        </div>

        {/* Right Navigation Chevron */}
        <button
          onClick={handleNext}
          className="absolute right-4 sm:right-6 lg:right-16 top-1/2 -translate-y-1/2 z-20 p-3.5 rounded-full border-2 border-[#1D2740] bg-[#0FB4F5] text-white shadow-[3px_3px_0px_#1D2740] hover:translate-x-0.5 hover:-translate-y-[calc(50%+2px)] active:translate-y-[-50%] transition-transform cursor-pointer flex items-center justify-center"
          aria-label="Next Testimonial"
        >
          <FaChevronRight size={14} />
        </button>
      </div>

      <div className="max-w-[1280px] mx-auto">
        {/* Pagination Indicator Dots */}
        <div className="flex justify-center items-center gap-3.5 mt-8">
          {testimonialsData.map((_, index) => {
            const activeDot = (currentIndex % testimonialsData.length) === index;
            return (
              <button
                key={index}
                onClick={() => {
                  setTransitionDuration(700);
                  setCurrentIndex(testimonialsData.length + index);
                }}
                className={`w-3.5 h-3.5 rounded-full border-2 border-[#1D2740] transition-all duration-300 cursor-pointer ${
                  activeDot
                    ? "bg-orange-500 scale-125 shadow-[1px_1px_0px_#1D2740]"
                    : "bg-[#0FB4F5]"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TestimonialCard({ item, active }) {
  return (
    <div
      className={`
        shrink-0
        rounded-[36px]
        border-[3px]
        border-[#1D2740]
        bg-white
        shadow-[8px_8px_0px_#1D2740]
        transition-all
        duration-500
        flex
        flex-col
        text-left
        ${
          active
            ? "w-[290px] sm:w-[340px] lg:w-[650px] p-6 lg:p-8 lg:grid lg:grid-cols-[1fr_260px] lg:gap-8 min-h-[380px]"
            : "w-[290px] sm:w-[340px] lg:w-[320px] p-6 gap-6 min-h-[380px] justify-between opacity-60 scale-95"
        }
      `}
    >
      {/* Testimonial Text Info */}
      <div className="flex flex-col justify-between flex-1">
        <div>
          {/* Orange Stars */}
          <div className="flex items-center gap-0.5 mb-4">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} className="text-orange-500 text-sm" />
            ))}
          </div>

          {/* Review Text */}
          <p className="text-[#1D2740] font-semibold text-sm lg:text-base leading-relaxed tracking-wide mb-6 italic">
            "{item.text}"
          </p>
        </div>

        {/* Author Details */}
        <div className="flex flex-col items-start mt-auto pb-4">
          <div className="w-12 h-[2px] bg-[#1D2740]/15 my-4" />
          <span className="font-extrabold text-[#1D2740] text-sm">
            &mdash; {item.name}
          </span>
        </div>
      </div>

      {/* WhatsApp chat screenshot image */}
      <div
        className="
          flex
          items-center
          justify-center
          mt-6
          lg:mt-0
          w-full
        "
      >
        <img
          src={item.image}
          alt={`Chat screenshot for ${item.name}`}
          className={`
            border-2
            border-[#1D2740]
            shadow-[4px_4px_0px_#1D2740]
            rounded-2xl
            object-cover
            object-bottom
            w-full
            transition-all
            duration-500
            ${active ? "h-[200px] lg:h-[320px]" : "h-[200px]"}
          `}
        />
      </div>
    </div>
  );
}

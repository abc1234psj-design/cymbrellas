import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";

// Returns the inner window width, updating on resize.
function useWindowWidth() {
  const [width, setWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1024
  );
  useEffect(() => {
    const handler = () => setWidth(window.innerWidth);
    window.addEventListener("resize", handler, { passive: true });
    return () => window.removeEventListener("resize", handler);
  }, []);
  return width;
}

const allImgs = Object.values(
  import.meta.glob("../assets/All/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" })
);
const birthdayImgs = Object.values(
  import.meta.glob("../assets/Birthday/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" })
);
const specialImgs = Object.values(
  import.meta.glob("../assets/Special/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" })
);
const anniversaryImgs = Object.values(
  import.meta.glob("../assets/Anniversery Cake/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" })
);
const engagementImgs = Object.values(
  import.meta.glob("../assets/Engagement Cake/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" })
);
const dollImgs = Object.values(
  import.meta.glob("../assets/Doll cake/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" })
);
const foundantImgs = Object.values(
  import.meta.glob("../assets/Foundant cake/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" })
);
const retirementImgs = Object.values(
  import.meta.glob("../assets/Retirement cake/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" })
);
const tierImgs = Object.values(
  import.meta.glob("../assets/Tier Cake/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" })
);
const babyShowerImgs = Object.values(
  import.meta.glob("../assets/Baby Shower/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" })
);
const cartoonImgs = Object.values(
  import.meta.glob("../assets/Cartoon Cake/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" })
);
const photoImgs = Object.values(
  import.meta.glob("../assets/Photo Cake/*.{jpg,jpeg,png,webp}", { eager: true, import: "default" })
);

let _id = 1;
function makeCakes(images, category, titlePrefix) {
  return images.map((img, index) => ({
    id: _id++,
    title: `${titlePrefix} ${index + 1}`,
    category,
    image: img,
    description: `A beautiful ${category} cake handcrafted with love and premium ingredients.`,
  }));
}

const allCakeData = makeCakes(allImgs, "All", "Cake");

const cakeData = [
  ...makeCakes(birthdayImgs, "Birthday", "Birthday Cake"),
  ...makeCakes(specialImgs, "Special", "Special Cake"),
  ...makeCakes(anniversaryImgs, "Anniversery Cake", "Anniversary Cake"),
  ...makeCakes(engagementImgs, "Engagement Cake", "Engagement Cake"),
  ...makeCakes(dollImgs, "Doll Cake", "Doll Cake"),
  ...makeCakes(foundantImgs, "Foundant Cake", "Foundant Cake"),
  ...makeCakes(retirementImgs, "Retirement Cake", "Retirement Cake"),
  ...makeCakes(tierImgs, "Tier Cake", "Tier Cake"),
  ...makeCakes(babyShowerImgs, "Baby Shower", "Baby Shower Cake"),
  ...makeCakes(cartoonImgs, "Cartoon Cake", "Cartoon Cake"),
  ...makeCakes(photoImgs, "Photo Cake", "Photo Cake"),
];

const categories = [
  "All",
  "Birthday",
  "Special",
  "Anniversery Cake",
  "Engagement Cake",
  "Doll Cake",
  "Foundant Cake",
  "Retirement Cake",
  "Tier Cake",
  "Baby Shower",
  "Cartoon Cake",
  "Photo Cake",
];

export default function Cakes() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [showMore, setShowMore] = useState(false);
  const [sliderIndex, setSliderIndex] = useState(0);
  const [selectedCake, setSelectedCake] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  // 1 card on mobile, 3 on desktop (lg breakpoint = 1024 px)
  const windowWidth  = useWindowWidth();
  const visibleCount = windowWidth >= 1024 ? 3 : 1;

  const filteredCakes = useMemo(() => {
    if (selectedCategory === "All") return allCakeData;
    return cakeData.filter((cake) => cake.category === selectedCategory);
  }, [selectedCategory]);

  const initialCards = filteredCakes.slice(0, 6);
  const extraCards = filteredCakes.slice(6);

  const openCake = (cake) => {
    const index = filteredCakes.findIndex((item) => item.id === cake.id);
    setCurrentIndex(index);
    setSelectedCake(cake);
  };

  const nextCake = () => {
    const next = (currentIndex + 1) % filteredCakes.length;
    setCurrentIndex(next);
    setSelectedCake(filteredCakes[next]);
  };

  const prevCake = () => {
    const prev = (currentIndex - 1 + filteredCakes.length) % filteredCakes.length;
    setCurrentIndex(prev);
    setSelectedCake(filteredCakes[prev]);
  };

  return (
    <section id="cakes" className="bg-white py-24 px-4 sm:px-6">
      <div className="mx-auto max-w-[1140px]">
        <div className="mb-14 text-center">
          <span className="inline-block rounded-full border border-[#1D2740] bg-[#0FB4F5] px-5 py-2 text-xs font-semibold tracking-[0.35em] text-white shadow-[3px_3px_0px_#1D2740]">
            BAKED WITH LOVE
          </span>
          <h2 className="mt-5 text-4xl font-bold text-gray-900">Our Cakes</h2>
          <p className="mt-4 text-lg text-gray-500">Browse cakes by category</p>
        </div>

        <div className="mb-10 flex flex-wrap justify-center gap-2.5">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setSelectedCategory(category);
                setShowMore(false);
                setSelectedCake(null);
              }}
              className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition-all duration-300 ${
                selectedCategory === category
                  ? "border-[#1D2740] bg-[#0FB4F5] text-white shadow-[3px_3px_0px_#1D2740]"
                  : "border-[#1D2740] bg-white text-[#1D2740] shadow-[3px_3px_0px_#1D2740] hover:bg-gray-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4 md:gap-6 lg:block lg:columns-3 lg:gap-6 px-2">
          {initialCards.map((cake) => (
            <CakeCard key={cake.id} cake={cake} onClick={() => openCake(cake)} />
          ))}
        </div>

        {extraCards.length > 0 && !showMore && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => {
                setSliderIndex(0);
                setShowMore(true);
                document
                  .getElementById("cakes")
                  ?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className="inline-flex items-center gap-3 rounded-2xl border-[3px] border-[#1D2740] bg-[#23b5f5] px-8 py-4 text-sm font-bold uppercase tracking-[0.12em] text-white shadow-[4px_4px_0px_#1D2740] transition-transform hover:-translate-y-0.5"
            >
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 shrink-0 fill-current">
                <path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2zm6.5 7.5.8 2.5 2.5.8-2.5.8-.8 2.5-.8-2.5-2.5-.8 2.5-.8.8-2.5zM5 13l.6 1.9L7.5 15.5 5.6 16l-.6 1.9-.6-1.9L2.5 16l1.9-.6L5 13z" />
              </svg>
              <span>Load More Cakes</span>
            </button>
          </div>
        )}

        {showMore && extraCards.length > 0 && createPortal(
          <div className="fixed inset-0 z-[1800] flex items-center justify-center px-6 py-10 lg:px-10">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-2xl" />

            {/* Prev arrow — extreme left edge of the section */}
            {extraCards.length > visibleCount && (
              <button
                onClick={() => {
                  const maxIndex = extraCards.length - visibleCount;
                  setSliderIndex((prev) => (prev === 0 ? maxIndex : prev - 1));
                }}
                className="absolute left-4 lg:left-10 top-1/2 z-20 -translate-y-1/2 rounded-full border-2 border-[#1D2740] bg-[#23b5f5] p-3 text-white shadow-[4px_4px_0px_#1D2740] transition-transform hover:-translate-x-0.5 cursor-pointer"
                aria-label="Previous image"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 6l-6 6 6 6" />
                </svg>
              </button>
            )}

            {/* Next arrow — extreme right edge of the section */}
            {extraCards.length > visibleCount && (
              <button
                onClick={() => {
                  const maxIndex = extraCards.length - visibleCount;
                  setSliderIndex((prev) => (prev === maxIndex ? 0 : prev + 1));
                }}
                className="absolute right-4 lg:right-10 top-1/2 z-20 -translate-y-1/2 rounded-full border-2 border-[#1D2740] bg-[#23b5f5] p-3 text-white shadow-[4px_4px_0px_#1D2740] transition-transform hover:translate-x-0.5 cursor-pointer"
                aria-label="Next image"
              >
                <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M10 6l6 6-6 6" />
                </svg>
              </button>
            )}

            <div className="pointer-events-auto relative z-10 w-full max-w-[1140px]">
              <button
                onClick={() => setShowMore(false)}
                className="absolute right-2 top-[-56px] rounded-full border-2 border-[#1D2740] bg-white px-5 py-2 text-sm font-bold uppercase tracking-[0.18em] text-[#1D2740] shadow-[3px_3px_0px_#1D2740] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                Close
              </button>

              <div className="relative overflow-hidden w-full">
                <div
                  className="flex transition-transform duration-500 ease-out"
                  style={{ transform: `translateX(-${sliderIndex * (100 / visibleCount)}%)` }}
                >
                  {extraCards.map((cake) => (
                    <div
                      key={cake.id}
                      className="w-full lg:w-1/3 shrink-0 px-2 md:px-3"
                    >
                      <div
                        className="relative overflow-hidden rounded-[32px] border-[3px] border-[#1D2740] bg-black shadow-[6px_6px_0px_#1D2740]
                                   flex flex-col
                                   h-[calc(100dvh-150px)] lg:h-auto"
                      >
                        {/* Category badge */}
                        <div className="absolute left-5 top-5 z-10 rounded-2xl border-2 border-[#1D2740] bg-[#ff7600] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-black shadow-[3px_3px_0px_#1D2740]">
                          {cake.category}
                        </div>

                        <img
                          src={cake.image}
                          alt={cake.title}
                          className="w-full flex-1 min-h-0
                                     object-contain lg:object-cover
                                     lg:h-[350px]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

        {selectedCake && createPortal(
          <div className="fixed inset-0 z-[2000] flex items-center justify-center p-6">
            <div className="absolute inset-0 bg-black/70 backdrop-blur-xl" onClick={() => setSelectedCake(null)} />

            <div className="pointer-events-auto relative z-10 w-full max-w-[1320px]">
              <div className="relative mx-auto flex min-h-[70vh] items-center justify-center overflow-hidden rounded-[40px] bg-transparent px-6 py-10 shadow-2xl">
                <button
                  onClick={() => setSelectedCake(null)}
                  className="absolute right-5 top-5 z-30 rounded-full border-2 border-[#1D2740] bg-white/90 px-4 py-2 text-sm font-bold uppercase tracking-[0.18em] text-[#1D2740] shadow-[4px_4px_0px_#1D2740] transition-transform hover:-translate-y-0.5"
                  aria-label="Close image viewer"
                >
                  Close
                </button>

                <button
                  onClick={prevCake}
                  className="absolute left-5 top-1/2 z-20 -translate-y-1/2 rounded-full border-2 border-[#1D2740] bg-white/90 px-4 py-4 text-[#1D2740] shadow-[4px_4px_0px_#1D2740] transition-transform hover:-translate-x-0.5"
                  aria-label="Previous image"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 6l-6 6 6 6" />
                  </svg>
                </button>

                <div className="relative flex w-full items-center justify-center">
                  <img
                    src={selectedCake.image}
                    alt={selectedCake.title}
                    className="max-h-[75vh] w-auto max-w-full rounded-[28px] object-contain shadow-[0_20px_60px_rgba(29,39,64,0.35)]"
                  />
                </div>

                <button
                  onClick={nextCake}
                  className="absolute right-5 top-1/2 z-20 -translate-y-1/2 rounded-full border-2 border-[#1D2740] bg-white/90 px-4 py-4 text-[#1D2740] shadow-[4px_4px_0px_#1D2740] transition-transform hover:translate-x-0.5"
                  aria-label="Next image"
                >
                  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}
      </div>
    </section>
  );
}

function CakeCard({ cake, onClick }) {
  return (
    <div
      onClick={onClick}
      className="group relative cursor-pointer overflow-hidden rounded-3xl shadow-lg transition-all duration-300 hover:shadow-2xl mb-4 lg:mb-6 break-inside-avoid mx-auto w-full"
    >
      <div className="absolute left-5 top-5 z-10 rounded-2xl border-2 border-[#1D2740] bg-[#ff7600] px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-black shadow-[3px_3px_0px_#1D2740]">
        {cake.category}
      </div>

      <img
        src={cake.image}
        alt={cake.title}
        loading="lazy"
        className="h-[160px] sm:h-[240px] lg:h-auto w-full object-cover transition-all duration-500 group-hover:scale-105"
      />
    </div>
  );
}

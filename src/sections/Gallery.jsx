import { useState } from "react";
import { createPortal } from "react-dom";

import gal1 from "../assets/gallery/gal1.webp";
import gal2 from "../assets/gallery/gal2.webp";
import gal3 from "../assets/gallery/gal3.webp";
import gal4 from "../assets/gallery/gal4.webp";
import gal5 from "../assets/gallery/gal5.webp";
import gal6 from "../assets/gallery/gal6.webp";
import gal7 from "../assets/gallery/gal7.webp";
import gal8 from "../assets/gallery/gal8.webp";
import gal9 from "../assets/gallery/gal9.webp";
import gal10 from "../assets/gallery/gal10.webp";
import gal11 from "../assets/gallery/gal11.webp";
import gal12 from "../assets/gallery/gal12.webp";
import gal13 from "../assets/gallery/gal13.webp";
import gal14 from "../assets/gallery/gal14.webp";

const galleryImages = [
  {
    id: 1,
    image: gal12,
  },
  {
    id: 2,
    image: gal3,
  },
  {
    id: 3,
    image: gal8,
  },
  {
    id: 4,
    image: gal1,
  },
  {
    id: 5,
    image: gal14,
  },
  {
    id: 6,
    image: gal5,
  },
  {
    id: 7,
    image: gal10,
  },
  {
    id: 8,
    image: gal2,
  },
  {
    id: 9,
    image: gal11,
  },
  {
    id: 10,
    image: gal6,
  },
  {
    id: 11,
    image: gal13,
  },
  {
    id: 12,
    image: gal4,
  },
  {
    id: 13,
    image: gal9,
  },
  {
    id: 14,
    image: gal7,
  },
];


export default function Gallery() {
  const [showAll, setShowAll] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <section
      id="gallery"
      className="bg-white py-24 px-6"
    >
      <div className="max-w-[1280px] mx-auto">
        {/* Heading */}

        <div className="text-center mb-14">
          <span className="inline-block bg-[#0FB4F5] text-white px-5 py-2 rounded-full text-xs tracking-[0.35em] font-semibold shadow-[3px_3px_0px_#1D2740]">
            A VISUAL INSIGHT
          </span>

          <h2 className="text-4xl font-bold text-gray-900 mt-5">
            Gallery
          </h2>

          <p className="text-gray-500 mt-4 text-lg">
            Moments, creations and celebrations.
          </p>

          <div className="flex justify-center items-center gap-4 mt-8">
            <div className="w-16 h-1 bg-[#1D2740]" />
            <div className="w-5 h-5 rounded-full bg-orange-500 border-2 border-[#1D2740]" />
            <div className="w-3 h-3 rounded-full bg-[#0FB4F5] border border-[#1D2740]" />
            <div className="w-16 h-1 bg-[#1D2740]" />
          </div>
        </div>

        {/* Masonry Layout */}

        <div className="columns-1 md:columns-2 lg:columns-4 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={image.id}
              className={`mb-4 break-inside-avoid ${index >= 8 && !showAll ? "hidden lg:block" : ""}`}
            >
              <img
                src={image.image}
                alt="Gallery"
                loading="lazy"
                onClick={() => setSelectedImage(image.image)}
                className="
                  w-full
                  h-auto
                  rounded-3xl
                  cursor-pointer
                  shadow-md
                  hover:shadow-xl
                  hover:scale-[1.02]
                  transition-all
                  duration-300
                "
              />
            </div>
          ))}
        </div>

        {/* Load More */}

        {!showAll && (
          <div className="flex justify-center mt-10 lg:hidden">
            <button
              onClick={() => {
                setShowAll(true);
              }}
              className="inline-flex items-center gap-3 bg-[#23b5f5] text-white px-8 py-4 rounded-2xl border-[3px] border-[#1D2740] shadow-[4px_4px_0px_#1D2740] font-bold tracking-[0.12em] uppercase text-sm transition-transform hover:-translate-y-0.5"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="h-5 w-5 shrink-0 fill-current"
              >
                <path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2zm6.5 7.5.8 2.5 2.5.8-2.5.8-.8 2.5-.8-2.5-2.5-.8 2.5-.8.8-2.5zM5 13l.6 1.9L7.5 15.5 5.6 16l-.6 1.9-.6-1.9L2.5 16l1.9-.6L5 13z" />
              </svg>
              <span> Load More </span>
            </button>
          </div>
        )}

        {selectedImage && createPortal(
          <div
            className="
              fixed
              inset-0
              bg-black/85
              backdrop-blur-sm
              z-[1900]
              flex
              items-center
              justify-center
              p-6
            "
            onClick={() => setSelectedImage(null)}
          >
            {/* Close Button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
              className="
                absolute
                top-6
                right-6
                bg-[#ff5a5a]
                text-white
                p-3
                rounded-full
                border-[3px]
                border-[#1D2740]
                shadow-[4px_4px_0px_#1D2740]
                hover:-translate-y-0.5
                hover:-translate-x-0.5
                hover:shadow-[6px_6px_0px_#1D2740]
                active:translate-y-0
                active:translate-x-0
                active:shadow-[4px_4px_0px_#1D2740]
                transition-all
                cursor-pointer
                z-[1910]
              "
              aria-label="Close preview"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="3"
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Image Container to stop click propagation */}
            <div 
              className="relative max-w-full max-h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Preview"
                className="
                  max-w-[90vw]
                  max-h-[85vh]
                  object-contain
                  rounded-3xl
                  border-[4px]
                  border-[#1D2740]
                  shadow-[8px_8px_0px_#1D2740]
                  bg-white
                "
              />
            </div>
          </div>,
          document.body
        )}
      </div>
    </section>
  );
}

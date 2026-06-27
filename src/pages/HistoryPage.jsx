import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import logo from "../assets/cymbrellas-logo.png.webp";
import Reveal from "../components/Reveal";

// ── Vite eager glob: load all images from src/assets/history/ ─────────────────
// Drop files named exactly: 2025.jpg, 2024.jpg, 2023.jpg, 2022.jpg, 2019.jpg
// (also supports .jpeg, .png, .webp)
const historyImgs = import.meta.glob(
  "../assets/history/*.{jpg,jpeg,png,webp}",
  { eager: true, import: "default" }
);

// Helper: resolve all images for a year — returns an array of URL strings
function getImgs(year) {
  const extensions = ["jpg", "jpeg", "png", "webp"];
  const urls = [];

  // Check primary image (e.g. 2023.webp)
  for (const ext of extensions) {
    const key = `../assets/history/${year}.${ext}`;
    if (historyImgs[key]) {
      urls.push(historyImgs[key]);
      break;
    }
  }

  // Check additional images starting with year prefix (e.g. 2023_2.jpg, 20232.webp)
  const keys = Object.keys(historyImgs).sort();
  for (const key of keys) {
    const filename = key.substring(key.lastIndexOf("/") + 1, key.lastIndexOf("."));
    if (filename !== year && filename.startsWith(year)) {
      urls.push(historyImgs[key]);
    }
  }

  return urls;
}

// ── Milestone data — most recent first ────────────────────────────────────────
const milestones = [
  {
    year: "2025",
    title: "My FM North Maharashtra 40 Under 40",
    description:
      "Recognized among North Maharashtra's emerging entrepreneurs and business leaders for outstanding achievements, innovation, leadership, and contribution to business growth.",
    accent: "#0FB4F5",
  },
  {
    year: "2024",
    title: "My FM Hall of Fame Recognition",
    description:
      "A prestigious recognition celebrating sustained impact, entrepreneurial excellence, business growth, and continued contribution to the regional business ecosystem.",
    accent: "#ff7600",
  },
  {
    year: "2023",
    title: "Maharashtra Udyog Ratna",
    description:
      "Recognized for contributions to entrepreneurship, business excellence, and growth, reflecting dedication to innovation, leadership, and industry development.",
    accent: "#0FB4F5",
  },
  {
    year: "2022",
    title: "My FM – Zidd Ki Kahani",
    description:
      "Honored for determination, perseverance, and entrepreneurial spirit, recognizing the journey of building a successful business through passion and commitment.",
    accent: "#ff7600",
  },
  {
    year: "2019",
    title: "Opening Our First Branch in Nashik",
    description:
      "A major milestone that marked the beginning of our journey and laid the foundation for future growth and expansion.",
    accent: "#0FB4F5",
  },
];

// ── Image placeholder — branded design card shown when real image isn't added yet
function ImagePlaceholder({ year, accent, title }) {
  return (
    <div
      className="w-full rounded-2xl overflow-hidden"
      style={{
        background: `linear-gradient(135deg, ${accent}18 0%, ${accent}08 100%)`,
        border: `2px solid ${accent}30`,
      }}
    >
      <div className="flex flex-col items-center justify-center gap-5 py-14 px-8">

        {/* Brand logo — circular, consistent with the marker pin style */}
        <div
          className="w-20 h-20 rounded-full overflow-hidden border-[3px] shadow-lg"
          style={{ borderColor: accent }}
        >
          <img
            src={logo}
            alt="Cymbrellas"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Year in large type */}
        <div className="text-center">
          <p
            className="text-6xl font-black tracking-tight leading-none"
            style={{ color: `${accent}60` }}
          >
            {year}
          </p>
          <p className="text-sm font-semibold text-gray-400 mt-2 tracking-widest uppercase">
            {title}
          </p>
        </div>

        {/* Subtle "Coming Soon" label */}
        <span
          className="px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase"
          style={{
            backgroundColor: `${accent}15`,
            color: accent,
            border: `1.5px solid ${accent}30`,
          }}
        >
          Photo Coming Soon
        </span>

      </div>
    </div>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────
export default function HistoryPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#f8fbff]">

      {/* ── Hero Banner ─────────────────────────────────────────────────────── */}
      {/* Reuses same blue and black pattern as MasterFranchise */}
      <div className="bg-[#0FB4F5] pt-[88px]">
        <div className="max-w-[1280px] mx-auto px-6 py-14">

          {/* Back button */}
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-[#1D2740]/80 hover:text-[#1D2740] text-sm mb-8 transition-colors font-medium"
          >
            <FaArrowLeft size={12} /> Back
          </button>

          {/* Page title */}
          <div>
            <p className="text-orange-500 text-xs tracking-[0.3em] font-semibold uppercase mb-3">
              Cymbrellas
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-[#1D2740] leading-tight">
              Our Journey
            </h1>
            <p className="text-[#1D2740]/80 mt-5 max-w-2xl leading-relaxed text-lg font-medium">
              A story of growth, perseverance, recognition, and milestones that
              shaped our journey from a single branch to multiple achievements.
            </p>
          </div>

          {/* Decorative divider — same pattern used across the site */}
          <div className="flex items-center gap-4 mt-10">
            <div className="w-14 h-1 bg-[#1D2740]/30" />
            <div className="w-4 h-4 rounded-full bg-[#0A1B4D]" />
            <div className="w-2.5 h-2.5 rounded-full bg-orange-500" />
            <div className="w-14 h-1 bg-[#1D2740]/30" />
          </div>
        </div>
      </div>

      {/* ── Timeline Section ─────────────────────────────────────────────────── */}
      <Reveal className="max-w-5xl mx-auto px-6 py-20">
        <div className="relative">

          {/* ── Center line ─── left-aligned on mobile, centered on md+ ───── */}
          {/* Mobile: line at left-8 (aligns with dot center)                  */}
          {/* Desktop: line at left-1/2 (centered between alternating cards)   */}
          <div
            className="
              absolute
              top-0
              bottom-0
              w-0.5
              bg-gradient-to-b
              from-[#0FB4F5]
              via-[#0FB4F5]/60
              to-[#0FB4F5]/20
              left-8
              md:left-1/2
              md:-translate-x-px
            "
          />

          <div className="space-y-16">
            {milestones.map((item, index) => {
              const imgs = getImgs(item.year);
              const isLeft = index % 2 === 0; // alternates on desktop

              return (
                <div
                  key={item.year}
                  className={`
                    relative flex items-start gap-6
                    md:gap-0
                    ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}
                  `}
                >
                  {/* ── Timeline dot + year badge ─────────────────────────── */}
                  {/* Mobile: fixed at left-0 aligned with the left-8 line    */}
                  {/* Desktop: absolutely centered on the midline             */}
                  <div
                    className="
                      relative z-10
                      flex-shrink-0
                      flex flex-col items-center gap-2
                      md:absolute md:left-1/2 md:-translate-x-1/2
                      md:top-10
                    "
                  >
                    {/* Dot */}
                    <div
                      className="w-10 h-10 rounded-full border-4 border-white shadow-lg flex-shrink-0"
                      style={{ backgroundColor: item.accent }}
                    />

                    {/* Year badge — visible only on desktop beside the dot */}
                    <span
                      className="
                        hidden md:inline-block
                        px-3 py-1 rounded-full text-xs font-bold text-white shadow-md
                        whitespace-nowrap
                      "
                      style={{ backgroundColor: item.accent }}
                    >
                      {item.year}
                    </span>
                  </div>

                  {/* ── Card ─────────────────────────────────────────────── */}
                  {/* Mobile: full width after the dot                       */}
                  {/* Desktop: half-width on alternating sides of center line */}
                  <div
                    className="
                      flex-1
                      md:w-[calc(50%-3rem)]
                      md:flex-none
                      ml-2
                      md:ml-0
                      md:px-8
                    "
                  >
                    {/* Card shell — matches existing History.jsx card style */}
                    <div
                      className="
                        relative
                        bg-white
                        border-2
                        border-gray-100
                        rounded-3xl
                        p-6
                        shadow-sm
                        hover:shadow-xl
                        transition-all
                        duration-300
                        overflow-hidden
                      "
                    >
                      {/* Subtle top accent stripe */}
                      <div
                        className="absolute top-0 left-0 right-0 h-1 rounded-t-3xl"
                        style={{ backgroundColor: item.accent }}
                      />

                      {/* Year badge on mobile (inside card) */}
                      <span
                        className="
                          md:hidden
                          inline-block
                          px-3 py-1 rounded-full text-xs font-bold text-white mb-4
                        "
                        style={{ backgroundColor: item.accent }}
                      >
                        {item.year}
                      </span>

                      {/* Title */}
                      <h3 className="text-xl font-bold text-[#0A1B4D] leading-snug">
                        {item.title}
                      </h3>

                      {/* Description */}
                      <p className="mt-3 text-gray-600 leading-relaxed text-sm">
                        {item.description}
                      </p>

                      {/* ── Image area ─────────────────────────────────────── */}
                      {/* object-fit: contain — NEVER crop the image           */}
                      <div className="mt-5">
                        {imgs.length > 0 ? (
                          <div className="flex flex-col gap-4">
                            {imgs.map((singleImg, idx) => (
                              <div
                                key={idx}
                                className="w-full bg-gray-50 rounded-2xl p-3 flex items-center justify-center border border-gray-100 hover:shadow-md transition-shadow duration-300"
                              >
                                <img
                                  src={singleImg}
                                  alt={`${item.title} - ${idx + 1}`}
                                  loading="lazy"
                                  style={{ objectFit: "contain" }}
                                  className="
                                    max-w-full
                                    max-h-[300px]
                                    w-auto
                                    h-auto
                                    rounded-xl
                                    block
                                  "
                                />
                              </div>
                            ))}
                          </div>
                        ) : (
                          <ImagePlaceholder year={item.year} accent={item.accent} title={item.title} />
                        )}
                      </div>

                    </div>
                  </div>

                  {/* ── Spacer: fills the opposite half on desktop ─────────── */}
                  <div className="hidden md:block md:w-[calc(50%-3rem)] md:flex-none" />
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </div>
  );
}

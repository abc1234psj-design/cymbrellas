import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  FaBars,
  FaBirthdayCake,
  FaTimes,
  FaAward,
} from "react-icons/fa";

import navbarLogo from "../assets/Cymbrella_name.svg";

const Navbar = ({ openCustomizeModal }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // On home page: smooth scroll to section.
  // On other pages (franchise forms): navigate to /#section so the home page
  // loads and the browser jumps to the correct anchor.
  const scrollToSection = (id) => {
    if (pathname === "/") {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      navigate(`/#${id}`);
    }
    setMobileOpen(false);
    setMoreOpen(false);
  };

  const goHome = () => {
    navigate("/");
    setMobileOpen(false);
  };

  const navLink =
    "text-[#334155] font-medium text-[15px] px-4 py-2 rounded-full transition-all duration-300 hover:bg-[#0FB4F5] hover:text-white";

  const mobileNavLink =
    "w-full rounded-2xl border-2 border-[#1D2740]/10 bg-white px-5 py-3 text-left text-[#334155] font-semibold transition-all hover:border-[#1D2740] hover:text-[#1D2740] hover:shadow-[3px_3px_0px_#1D2740] active:translate-x-px active:translate-y-px active:shadow-none";

  return (
    <>
      <nav className="fixed top-0 left-0 w-full bg-white shadow-[0_2px_10px_rgba(15,23,42,0.08)] z-[1000] border-b border-black/5">
        <div className="max-w-[1600px] mx-auto px-6">
          <div className="h-[88px] flex items-center justify-between gap-8">
            <div className="flex items-center gap-6 nav:gap-0">
              <button
                className="block nav:hidden rounded-2xl border-2 border-[#1D2740] bg-white p-2.5 text-[#1D2740] shadow-[3px_3px_0px_#1D2740] cursor-pointer"
                onClick={() => setMobileOpen(true)}
                aria-label="Open menu"
              >
                <FaBars />
              </button>

              <button
                onClick={goHome}
                className="flex items-center justify-center gap-3 shrink-0 nav:w-auto nav:justify-start cursor-pointer"
              >
                <img
                  src={navbarLogo}
                  alt="Cymbrellas"
                  className="h-[58px] w-auto object-contain"
                />
              </button>
            </div>

            <div className="hidden nav:flex items-center gap-8 lg:gap-10 flex-1 justify-center">
              <button
                className={navLink}
                onClick={() => scrollToSection("home")}
              >
                Home
              </button>

              <button
                className={navLink}
                onClick={() => scrollToSection("cakes")}
              >
                Cakes
              </button>

              <button
                className={navLink}
                onClick={() => scrollToSection("gallery")}
              >
                Gallery
              </button>

              <button
                className={navLink}
                onClick={() => scrollToSection("outlets")}
              >
                Outlets
              </button>

              <div className="relative group">
                <button className={`${navLink} flex items-center gap-2`}>
                  More
                  <span className="text-[10px] leading-none">▼</span>
                </button>

                <div className="absolute left-1/2 top-full z-50 hidden -translate-x-1/2 pt-3 group-hover:block">
                  <div className="min-w-44 overflow-hidden rounded-2xl border-2 border-[#1D2740] bg-white shadow-[4px_4px_0px_#1D2740]">
                    <button
                      onClick={() => navigate("/about-us")}
                      className="block w-full px-5 py-3 text-left text-[#334155] hover:bg-[#f8fbff] cursor-pointer"
                    >
                      About Us
                    </button>
                    <button
                      onClick={() => navigate("/history")}
                      className="block w-full px-5 py-3 text-left text-[#334155] hover:bg-[#f8fbff] cursor-pointer"
                    >
                      History
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden nav:flex items-center gap-3 shrink-0">
              <button
                onClick={() => scrollToSection("franchise")}
                className="
                  inline-flex
                  items-center
                  gap-2
                  bg-[#1CA9E9]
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
                  cursor-pointer
                "
              >
                <FaAward size={12} />
                Join Our Franchise
              </button>

              <button
                onClick={openCustomizeModal}
                className="
                  inline-flex
                  items-center
                  gap-2
                  bg-[#ff7600]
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
                  hover:translate-x-px
                  hover:translate-y-px
                  hover:shadow-[3px_3px_0px_#1D2740]
                  transition-all
                  cursor-pointer
                "
              >
                <FaBirthdayCake size={12} />
                Customise
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Backdrop */}
      <div
        className={`fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1100] transition-opacity duration-300 nav:hidden ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileOpen(false)}
      />

      {/* Mobile Menu Slide-out Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[85%] max-w-[380px] bg-white border-l-4 border-[#1D2740] z-[1200] shadow-2xl transition-transform duration-300 ease-out nav:hidden flex flex-col ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Drawer Header */}
        <div className="p-6 flex items-center justify-between border-b border-[#1D2740]/10">
          <img src={navbarLogo} alt="Cymbrellas" className="h-[40px] w-auto" />
          <button
            onClick={() => setMobileOpen(false)}
            className="rounded-xl border-2 border-[#1D2740] p-2 bg-white text-[#1D2740] shadow-[2px_2px_0px_#1D2740] active:translate-x-px active:translate-y-px active:shadow-none transition-all cursor-pointer"
            aria-label="Close menu"
          >
            <FaTimes size={16} />
          </button>
        </div>

        {/* Drawer Body - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
          <button
            onClick={() => scrollToSection("home")}
            className={mobileNavLink}
          >
            Home
          </button>

          <button
            onClick={() => scrollToSection("cakes")}
            className={mobileNavLink}
          >
            Cakes
          </button>

          <button
            onClick={() => scrollToSection("gallery")}
            className={mobileNavLink}
          >
            Gallery
          </button>

          <button
            onClick={() => scrollToSection("outlets")}
            className={mobileNavLink}
          >
            Outlets
          </button>

          <div className="flex flex-col gap-2">
            <button
              onClick={() => setMoreOpen(!moreOpen)}
              className={`${mobileNavLink} flex items-center justify-between`}
            >
              <span>More</span>
              <span className={`text-xs transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`}>
                ▼
              </span>
            </button>

            {moreOpen && (
              <div className="flex flex-col gap-2 pl-4 mt-1 border-l-2 border-[#1D2740]/10">
                <button
                  onClick={() => {
                    navigate("/about-us");
                    setMobileOpen(false);
                    setMoreOpen(false);
                  }}
                  className={mobileNavLink}
                >
                  About Us
                </button>
                <button
                  onClick={() => {
                    navigate("/history");
                    setMobileOpen(false);
                    setMoreOpen(false);
                  }}
                  className={mobileNavLink}
                >
                  History
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Drawer Footer */}
        <div className="p-6 border-t border-[#1D2740]/10 bg-[#f8fafc] flex flex-col gap-3">
          <button
            onClick={() => {
              scrollToSection("franchise");
              setMobileOpen(false);
            }}
            className="
              w-full
              inline-flex
              items-center
              justify-center
              gap-2
              bg-[#1CA9E9]
              text-white
              py-3
              rounded-2xl
              font-extrabold
              text-[14px]
              uppercase
              border-2
              border-[#1D2740]
              shadow-[4px_4px_0px_#1D2740]
              active:translate-x-[2px]
              active:translate-y-[2px]
              active:shadow-none
              transition-all
              cursor-pointer
            "
          >
            <FaAward size={14} />
            Join Our Franchise
          </button>

          <button
            onClick={() => {
              openCustomizeModal();
              setMobileOpen(false);
            }}
            className="
              w-full
              inline-flex
              items-center
              justify-center
              gap-2
              bg-[#ff7600]
              text-white
              py-3
              rounded-2xl
              font-extrabold
              text-[14px]
              uppercase
              border-2
              border-[#1D2740]
              shadow-[4px_4px_0px_#1D2740]
              active:translate-x-[2px]
              active:translate-y-[2px]
              active:shadow-none
              transition-all
              cursor-pointer
            "
          >
            <FaBirthdayCake size={14} />
            Customise
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;

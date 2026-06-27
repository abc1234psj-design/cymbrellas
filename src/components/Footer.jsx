import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
} from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";

import logo from "../assets/Cymbrella_name.svg";

export default function Footer() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const scrollToSection = (id) => {
    if (pathname === "/") {
      const section = document.getElementById(id);
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      navigate(`/#${id}`);
    }
  };

  return (
    <footer className="bg-[#700020] text-white">

      <div className="max-w-[1400px] mx-auto px-6 py-16">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Logo */}

          <div>
            <img
              src={logo}
              alt="Cymbrellas"
              className="h-20 object-contain"
            />

            <p className="mt-6 text-white/80 leading-relaxed">
              Creating memorable celebrations through
              handcrafted cakes, premium ingredients,
              and exceptional customer experiences.
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-2xl font-bold mb-6">
              Quick Links
            </h3>

            <ul className="space-y-4">

              <li>
                <button
                  onClick={() => scrollToSection("home")}
                  className="hover:text-[#0FB4F5] text-left cursor-pointer transition-colors"
                >
                  Home
                </button>
              </li>

              <li>
                <button
                  onClick={() => scrollToSection("cakes")}
                  className="hover:text-[#0FB4F5] text-left cursor-pointer transition-colors"
                >
                  Cakes
                </button>
              </li>

              <li>
                <button
                  onClick={() => scrollToSection("gallery")}
                  className="hover:text-[#0FB4F5] text-left cursor-pointer transition-colors"
                >
                  Gallery
                </button>
              </li>

              <li>
                <button
                  onClick={() => scrollToSection("outlets")}
                  className="hover:text-[#0FB4F5] text-left cursor-pointer transition-colors"
                >
                  Outlets
                </button>
              </li>

              <li>
                <button
                  onClick={() => scrollToSection("franchise")}
                  className="hover:text-[#0FB4F5] text-left cursor-pointer transition-colors"
                >
                  Franchise
                </button>
              </li>

              <li>
                <button
                  onClick={() => navigate("/about-us")}
                  className="hover:text-[#0FB4F5] text-left cursor-pointer transition-colors"
                >
                  About Us
                </button>
              </li>

              <li>
                <button
                  onClick={() => navigate("/history")}
                  className="hover:text-[#0FB4F5] text-left cursor-pointer transition-colors"
                >
                  History
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h3 className="text-2xl font-bold mb-6">
              Contact
            </h3>

            <div className="space-y-4 text-white/80">

              <p>
                📞 +91 86006 50192
              </p>

              <p>
                ✉️ cymbrellasthebaketown55@gmail.com
              </p>

              <p>
                📍 For locations check our{" "}
                <button
                  onClick={() => scrollToSection("outlets")}
                  className="underline hover:text-[#0FB4F5] cursor-pointer transition-colors"
                >
                  outlets
                </button>
              </p>

            </div>

            {/* Socials */}

            <div className="flex gap-4 mt-8">

              <a
                href="https://www.instagram.com/cymbrellasnashik?igsh=MTQyYmx4NmRsaHM4cQ%3D%3D&utm_source=qr"
                className="
                  w-10 h-10
                  rounded-full
                  bg-white/10
                  flex items-center justify-center
                  hover:bg-[#0FB4F5]
                  transition-all
                "
              >
                <FaInstagram />
              </a>

              <a
                href="https://www.facebook.com/cymbrellas"
                className="
                  w-10 h-10
                  rounded-full
                  bg-white/10
                  flex items-center justify-center
                  hover:bg-[#0FB4F5]
                  transition-all
                "
              >
                <FaFacebookF />
              </a>

              <a
                href="https://wa.me/918600650192"
                className="
                  w-10 h-10
                  rounded-full
                  bg-white/10
                  flex items-center justify-center
                  hover:bg-[#0FB4F5]
                  transition-all
                "
              >
               <FaWhatsapp />
              </a>

            </div>
          </div>

        </div>

        {/* Bottom */}

        <div
          className="
            mt-16
            pt-8
            border-t
            border-white/10
            flex
            flex-col
            md:flex-row
            justify-between
            items-center
            gap-4
          "
        >
          <p className="text-white/70 text-sm">
            © 2019-2026 Cymbrellas. All Rights Reserved.
          </p>

          <p className="text-white/80 text-lg">
            Crafted with ❤️ by <span className="font-bold text-[#0FB4F5]">SpyreStudios</span>
          </p>
        </div>
      </div>

    </footer>
  );
}

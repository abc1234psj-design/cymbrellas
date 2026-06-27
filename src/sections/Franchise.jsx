import { useNavigate } from "react-router-dom";
import {
  FaAward,
  FaStore,
} from "react-icons/fa";

export default function Franchise() {
  const navigate = useNavigate();
  return (
    <section
      id="franchise"
      className="bg-white py-24 px-6"
    >
      <div className="max-w-[1380px] mx-auto">

        {/* Heading */}

        <div className="text-center mb-16">
          <span className="inline-block bg-[#0FB4F5] text-white px-5 py-2 rounded-full text-xs tracking-[0.35em] font-semibold shadow-[3px_3px_0px_#1D2740]">
            JOIN OUR FRANCHISEE
          </span>

          <h2 className="text-4xl font-bold text-[#0A1B4D] mt-5">
            Franchisee Opportunity
          </h2>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto text-base">
            Be a part of the fast-growing Cymbrellas family.
            Choose your preferred franchise venture style.
          </p>

          {/* Decorative Divider */}

          <div className="flex justify-center items-center gap-4 mt-6">
            <div className="w-14 h-1 bg-[#0A1B4D]" />

            <div className="w-5 h-5 rounded-full bg-orange-500 border-2 border-[#0A1B4D]" />

            <div className="w-3 h-3 rounded-full bg-[#0FB4F5] border border-[#0A1B4D]" />

            <div className="w-14 h-1 bg-[#0A1B4D]" />
          </div>
        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 gap-10 lg:gap-12">

          {/* Master Franchise */}

          <div className="relative">
            
            <div
              className="
                absolute
                inset-0
                translate-x-3
                translate-y-3
                rounded-[32px]
                bg-[#0FB4F5]
              "
            />

            <div
              className="
                relative
                bg-white
                border-4
                border-[#1D2740]
                rounded-[32px]
                p-10
                h-full
              "
            >
              <div className="flex justify-center">
                <div
                  className="
                    w-14
                    h-14
                    rounded-3xl
                    border-2
                    border-[#1D2740]
                    flex
                    items-center
                    justify-center
                    shadow-[4px_4px_0px_#1D2740]
                  "
                >
                  <FaAward
                    size={34}
                    className="text-[#1D2740]"
                  />
                </div>
              </div>

              <h3
                className="
                  text-2xl
                  font-bold
                  text-center
                  mt-6
                  text-[#0A1B4D]
                "
              >
                Master Franchisee
              </h3>

              <p
                className="
                  text-center
                  text-gray-600
                  mt-5
                  leading-relaxed
                  max-w-lg
                  mx-auto
                "
              >
                Acquire complete operational custody
                and territorial expansion rights to
                manage and provision regional store
                systems.
              </p>

              <button
                onClick={() => navigate("/master-franchise")}
                className="
                  mt-12
                  w-full
                  bg-[#0FB4F5]
                  text-white
                  py-2.5
                  rounded-2xl
                  font-bold
                  text-sm
                  border-4
                  border-[#1D2740]
                  shadow-[4px_4px_0px_#1D2740]
                  hover:translate-x-[2px]
                  hover:translate-y-[2px]
                  hover:shadow-none
                  transition-all
                "
              >
                APPLY NOW
              </button>
            </div>
          </div>

          {/* Franchisee */}

          <div className="relative">

            <div
              className="
                absolute
                inset-0
                translate-x-3
                translate-y-3
                rounded-[32px]
                bg-orange-500
              "
            />

            <div
              className="
                relative
                bg-white
                border-4
                border-[#1D2740]
                rounded-[32px]
                p-10
                h-full
              "
            >
              <div className="flex justify-center">
                <div
                  className="
                    w-14
                    h-14
                    rounded-3xl
                    border-2
                    border-[#1D2740]
                    flex
                    items-center
                    justify-center
                    shadow-[4px_4px_0px_#1D2740]
                  "
                >
                  <FaStore
                    size={32}
                    className="text-[#1D2740]"
                  />
                </div>
              </div>

              <h3
                className="
                  text-2xl
                  font-bold
                  text-center
                  mt-6
                  text-[#0A1B4D]
                "
              >
                Franchisee
              </h3>

              <p
                className="
                  text-center
                  text-gray-600
                  mt-5
                  leading-relaxed
                  max-w-lg
                  mx-auto
                "
              >
                Run a standalone, high-footfall flagship
                retail store powered fully by pre-crafted
                ingredients, training and operational
                support systems.
              </p>

              <button
                onClick={() => navigate("/franchise")}
                className="
                  mt-8
                  w-full
                  bg-orange-500
                  text-white
                  py-2.5
                  rounded-2xl
                  font-bold
                  text-sm
                  border-4
                  border-[#1D2740]
                  shadow-[4px_4px_0px_#1D2740]
                  hover:translate-x-[2px]
                  hover:translate-y-[2px]
                  hover:shadow-none
                  transition-all
                "
              >
                APPLY NOW
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

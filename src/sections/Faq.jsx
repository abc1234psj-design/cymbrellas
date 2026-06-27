import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";

const faqs = [
  {
    question: "How far in advance should I place my order?",
    answer:
      "For standard cakes we recommend 24 hours, and 2-3 days for custom, tiered or fondant designs. For same-day requirements, call your nearest outlet and we will do our best to make it happen.",
  },
  {
    question: "Do you offer eggless and pure-veg cakes?",
    answer:
      "Yes. We offer a wide range of eggless and pure-veg cakes across our standard and customised collections.",
  },
  {
    question: "Can I get a cake with a custom photo or theme?",
    answer:
      "Absolutely. We can customise cakes with photos, characters, themes and special messages for celebrations of all kinds.",
  },
  {
    question: "What flavours and sizes are available?",
    answer:
      "We offer a rotating selection of popular flavours and sizes, with custom sizing available for larger events and tiered cakes.",
  },
  {
    question: "How can I open a Cymbrellas franchise?",
    answer:
      "You can apply through the franchise enquiry page on the website and our team will connect with you about the next steps.",
  },
];

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      className="
        relative
        overflow-hidden
        bg-[#FFF8EF]
        py-12
        px-6
      "
      style={{
        backgroundImage:
          "radial-gradient(circle at 1px 1px, rgba(29,39,64,0.08) 1px, transparent 0)",
        backgroundSize: "28px 28px",
      }}
    >
      <div className="relative max-w-[1180px] mx-auto">
        <div className="text-center max-w-4xl mx-auto">
          <span className="inline-flex items-center justify-center bg-[#0FB4F5] text-white px-3 py-1.5 rounded-full text-[0.55rem] tracking-[0.24em] font-semibold shadow-[2px_2px_0px_#1D2740]">
            GOOD TO KNOW
          </span>

          <h2 className="mt-5 text-2xl md:text-[2.4rem] font-bold text-[#1D2740] leading-[0.95]">
            Frequently Asked Questions
          </h2>

          <p className="mt-3 text-sm md:text-base text-[#7A7F92]">
            Everything you need to know before placing your order.
          </p>

          <div className="flex items-center justify-center gap-2.5 mt-5">
            <span className="w-10 h-1 rounded-full bg-[#1D2740]" />
            <span className="w-3.5 h-3.5 rounded-full bg-orange-500 border-2 border-[#1D2740]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#0FB4F5] border border-[#1D2740]" />
            <span className="w-10 h-1 rounded-full bg-[#1D2740]" />
          </div>
        </div>

        <div className="mt-8 space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = index === openIndex;

            return (
              <div key={faq.question} className="relative">
                <div className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-[16px] bg-[#1D2740]" />

                <div className="relative bg-white border-[3px] border-[#1D2740] rounded-[16px] px-4 md:px-5 py-3.5 md:py-4">
                  <button
                    type="button"
                    className="w-full flex items-center justify-between gap-5 text-left"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  >
                    <span className="text-[1rem] md:text-[1.35rem] font-bold text-[#1D2740] leading-tight">
                      {faq.question}
                    </span>

                    <span
                      className={`
                        flex h-7.5 w-7.5 md:h-9 md:w-9 shrink-0 items-center justify-center rounded-full border-2 border-[#1D2740]
                        ${isOpen ? "bg-[#0FB4F5]" : "bg-[#21B4F4]"}
                        shadow-[2px_2px_0px_#1D2740]
                        transition-transform duration-300
                      `}
                    >
                      <FaChevronDown
                        className={`
                          text-white
                          text-[0.65rem]
                          transition-transform duration-300
                          ${isOpen ? "rotate-180" : "rotate-0"}
                        `}
                      />
                    </span>
                  </button>

                  {isOpen && (
                    <div className="pt-3 pr-10 md:pr-12">
                      <p className="max-w-5xl text-[0.8rem] md:text-sm leading-relaxed text-[#697084]">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

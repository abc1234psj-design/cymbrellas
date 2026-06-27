const timelineData = [
  {
    year: "2010",
    title: "Brand Founded",
    description:
      "Cymbrellas began its journey with a passion for creating premium cakes and memorable celebrations.",
  },
  {
    year: "2013",
    title: "First Store Opened",
    description:
      "The first outlet opened and quickly became a favorite destination for cake lovers.",
  },
  {
    year: "2016",
    title: "Expansion Begins",
    description:
      "New outlets were added to serve a growing customer base across the city.",
  },
  {
    year: "2019",
    title: "Franchise Program Launch",
    description:
      "The franchise model was introduced to expand the brand's footprint and opportunities.",
  },
  {
    year: "2025",
    title: "Growing Across Maharashtra",
    description:
      "Continuing expansion with a focus on quality, innovation, and customer satisfaction.",
  },
];

export default function History() {
  return (
    <section
      id="history"
      className="bg-white py-28 px-6"
    >
      <div className="max-w-5xl mx-auto">

        {/* Heading */}

        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold text-[#0A1B4D]">
            Our Journey
          </h2>

          <p className="mt-4 text-gray-600 text-lg">
            A glimpse into the milestones that shaped Cymbrellas.
          </p>

          <div className="flex justify-center items-center gap-4 mt-8">
            <div className="w-16 h-1 bg-[#0A1B4D]" />

            <div className="w-5 h-5 rounded-full bg-orange-500 border-2 border-[#0A1B4D]" />

            <div className="w-3 h-3 rounded-full bg-[#0FB4F5] border border-[#0A1B4D]" />

            <div className="w-16 h-1 bg-[#0A1B4D]" />
          </div>
        </div>

        {/* Timeline */}

        <div className="relative">

          {/* Center Line */}

          <div
            className="
              absolute
              left-5
              top-0
              bottom-0
              w-1
              bg-[#0FB4F5]
            "
          />

          <div className="space-y-12">

            {timelineData.map((item, index) => (
              <div
                key={index}
                className="
                  relative
                  flex
                  gap-8
                  items-start
                "
              >
                {/* Timeline Dot */}

                <div
                  className="
                    relative
                    z-10
                    w-10
                    h-10
                    rounded-full
                    bg-orange-500
                    border-4
                    border-white
                    shadow-lg
                    flex-shrink-0
                  "
                />

                {/* Content Card */}

                <div
                  className="
                    bg-white
                    border
                    border-gray-200
                    rounded-3xl
                    p-6
                    shadow-sm
                    hover:shadow-xl
                    transition-all
                    duration-300
                    w-full
                  "
                >
                  <span
                    className="
                      inline-block
                      bg-[#0FB4F5]/10
                      text-[#0FB4F5]
                      px-4
                      py-1
                      rounded-full
                      text-sm
                      font-semibold
                    "
                  >
                    {item.year}
                  </span>

                  <h3
                    className="
                      text-2xl
                      font-bold
                      mt-4
                      text-[#0A1B4D]
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                      mt-3
                      text-gray-600
                      leading-relaxed
                    "
                  >
                    {item.description}
                  </p>
                </div>
              </div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}

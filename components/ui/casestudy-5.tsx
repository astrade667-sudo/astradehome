import React from "react";

interface CasestudyItem {
  tags: string;
  title: string;
  subtitle: string;
  image: string;
  mobileImage?: string;
  link?: string;
}

interface Casestudy5Props {
  featuredCasestudy?: CasestudyItem;
  casestudies?: CasestudyItem[];
}

const defaultFeaturedCasestudy: CasestudyItem = {
  tags: "☝️ Trusted since 2013",
  title: "Lowest Brokerage & Maximum Profit",
  subtitle:
    "Trade at industry-lowest brokerage fees so you keep more of what you earn.",
  image: "/featuredcard.png",
  link: "/",
};

const defaultCasestudies: CasestudyItem[] = [
  {
    tags: "☝️ Trusted since 2013",
    title: "Tax-Free Guidance & Expert Support",
    subtitle:
      "Get smart, personalized strategies and 24/7 assistance to trade confidently and save more on taxes.",
    image: "/taxfreedesktop.png",
    mobileImage: "/taxfreemobile.png",
    link: "/",
  },
  {
    tags: "☝️ Trusted since 2013",
    title: "Trusted Experience Since 2013",
    subtitle:
      "With 12+ years of proven reliability, AS Traders continues to help traders across India grow with confidence.",
    image: "/experiencedesktop.png",
    mobileImage: "/experiencemobile.png",
    link: "/",
  },
];

export const Casestudy5 = ({
  featuredCasestudy = defaultFeaturedCasestudy,
  casestudies = defaultCasestudies,
}: Casestudy5Props) => {
  return (
    <section
      id="the-why"
      className="pt-2 sm:pt-4 pb-6 mb-6 sm:mb-12 px-6 md:px-20"
    >
      <div className="container mx-auto">
        <div className="flex flex-row items-center justify-center mb-8">
          <h1 className="mt-8 max-w-6xl text-4xl font-semibold sm:text-3xl md:text-4xl lg:mt-16 xl:text-[5.25rem]">
            Why trade with us?
          </h1>
        </div>
        <div className="space-y-6">
          {/* Featured Card - Dark green */}
          <a
            href={featuredCasestudy.link || "#"}
            className="group block rounded-2xl bg-[#15392F] p-6 md:p-8 shadow-lg transition-shadow duration-500 ease-out hover:shadow-xl lg:grid lg:grid-cols-2 lg:gap-8"
          >
            <div className="flex flex-col justify-between gap-4">
              <div className="text-left">
                <span className="inline-block rounded-full bg-[#061F1F] px-4 py-2 text-sm font-medium text-[#fff]">
                  {featuredCasestudy.tags}
                </span>
                <h2 className="mt-4 mb-3 text-2xl sm:text-5xl font-bold text-[#9FE870]">
                  {featuredCasestudy.title}
                </h2>
              </div>
              <p className="text-lg sm:text-xl text-white">
                {featuredCasestudy.subtitle}
              </p>
            </div>
            <div className="mt-6 lg:mt-0">
              <div className="aspect-[16/9] w-full rounded-lg overflow-hidden">
                {featuredCasestudy.image && (
                  <img
                    src={featuredCasestudy.image}
                    alt={featuredCasestudy.title}
                    className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                )}
              </div>
            </div>
          </a>

          {/* Bottom Cards - Light mint green */}
          <div className="grid gap-6 lg:grid-cols-2">
            {casestudies.map((item, idx) => (
              <a
                key={idx}
                href={item.link || "#"}
                className="group flex flex-col justify-between rounded-2xl bg-[#DBF3E2] p-6 md:p-8 shadow-lg transition-shadow duration-500 ease-out hover:shadow-xl"
              >
                <div className="text-left">
                  <span className="inline-block rounded-full bg-[#163300]/90 px-4 py-2 text-sm font-medium text-white">
                    {item.tags}
                  </span>
                  <h2 className="mt-4 mb-3 text-2xl sm:text-5xl font-bold text-[#163300]">
                    {item.title}
                  </h2>
                </div>
                <p className="text-lg sm:text-xl text-[#0E0F0C] mb-6">
                  {item.subtitle}
                </p>
                <div className="mt-auto">
                  <div className="aspect-[16/9] w-full rounded-lg bg-[#1a3a2f] overflow-hidden">
                    {item.mobileImage && (
                      <img
                        src={item.mobileImage}
                        alt={item.title}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 lg:hidden"
                      />
                    )}
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.title}
                        className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 ${item.mobileImage ? 'hidden lg:block' : ''}`}
                      />
                    )}
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

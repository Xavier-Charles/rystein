const ComingSoon = () => {
  // const upcomingFeatures = [
  //   "Investment Opportunities",
  //   "Crypto Trading",
  //   "Savings Plans",
  //   "Insurance Products",
  //   "Credit Cards",
  //   "Mortgage Solutions",
  // ];
  const upcomingFeatures = [
    "More Coming Soon",
    "More Coming Soon",
    "More Coming Soon",
    "More Coming Soon",
    "More Coming Soon",
    "More Coming Soon",
  ];

  return (
    <div className="bg-primary-orange py-12 overflow-hidden">
      <div className="relative flex">
        {/* First marquee */}
        <div className="flex animate-marquee whitespace-nowrap">
          {upcomingFeatures.map((feature, index) => (
            <div key={`first-${index}`} className="mx-8 flex items-center">
              <span className=" italic text-2xl sm:text-3xl font-bold text-white">
                {feature}
              </span>
              <span className="italic ml-8 text-2xl sm:text-3xl font-light text-white/60">
                Coming Soon
              </span>
            </div>
          ))}
        </div>

        {/* Duplicate marquee for seamless loop */}
        <div className="absolute top-0 flex animate-marquee2 whitespace-nowrap">
          {upcomingFeatures.map((feature, index) => (
            <div key={`second-${index}`} className="mx-8 flex items-center">
              <span className="text-2xl sm:text-3xl font-bold text-white">
                {feature}
              </span>
              <span className="ml-8 text-2xl sm:text-3xl font-light text-white/60">
                Coming Soon
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;

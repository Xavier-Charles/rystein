const Services = () => {
  const services = [
    {
      title: "Personal Loan",
      description:
        "Get fast access to funds with flexible repayment options tailored to your personal needs.",
      icon: "/images/services/personal.png",
    },
    {
      title: "Business Loan",
      description:
        "Fuel your business with financing built for expansion, operations, and long-term success.",
      icon: "/images/services/business.png",
    },
    {
      title: "Auto Loan",
      description:
        "Finance your next vehicle easily with competitive rates and transparent terms, designed for you.",
      icon: "/images/services/auto.webp",
    },
  ];

  return (
    <div className="bg-background py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-semibold tracking-tight text-text-dark sm:text-5xl">
            Our Services
          </h2>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="flex flex-col items-center rounded-2xl bg-white p-8 shadow-sm ring-1 ring-primary-orange-light/10"
            >
              <div className="mb-0">
                <img
                  src={service.icon}
                  alt={service.title}
                  className="size-40"
                />
              </div>
              <h3 className="text-xl font-semibold text-text-dark mb-6">
                {service.title}
              </h3>
              <p className="text-center text-sm sm:text-base text-text-dark/60 mb-8 flex-grow">
                {service.description}
              </p>
              <button className="rounded-full border border-primary-orange px-6 py-2 text-sm font-medium text-primary-orange hover:bg-gray-50 transition-colors">
                Apply now
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="rounded-full bg-primary-green px-8 py-3 text-sm font-semibold text-white shadow-sm hover:bg-primary-green/90 transition-colors">
            View more
          </button>
        </div>
      </div>
    </div>
  );
};

export default Services;

export default function DailyPricesLuxury() {
  const items = [
    {
      name: "Euro",
      code: "EUR",
      price: "270 DZD",
      trend: "+1.2%",
      up: true,
      gradient: "from-blue-500 to-indigo-600",
    },
    {
      name: "Dollar",
      code: "USD",
      price: "250 DZD",
      trend: "-0.8%",
      up: false,
      gradient: "from-emerald-500 to-teal-600",
    },
    {
      name: "Gold",
      code: "24K",
      price: "10 800 DZD",
      trend: "+0.5%",
      up: true,
      gradient: "from-amber-400 to-yellow-600",
    },
    {
      name: "Silver",
      code: "Ag",
      price: "135 DZD",
      trend: "+0.2%",
      up: true,
      gradient: "from-slate-400 to-gray-600",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Title */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold tracking-tight">
Today's Prices          </h2>
          <p className="text-gray-500 mt-3 text-lg">
Currency & Metals          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item) => (
            <div
              key={item.name}
              className="relative rounded-3xl p-[1px] bg-gradient-to-br from-gray-200 to-gray-100 hover:scale-[1.02] transition"
            >
              <div className="bg-white rounded-3xl p-6 h-full">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-500">{item.name}</p>
                    <p className="text-3xl font-semibold mt-1">
                      {item.price}
                    </p>
                  </div>

                  <span
                    className={`text-sm font-medium px-3 py-1 rounded-full bg-gradient-to-r ${item.gradient} text-white`}
                  >
                    {item.trend}
                  </span>
                </div>

                <div className="mt-6">
                  <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${item.gradient}`}
                      style={{ width: item.up ? "70%" : "40%" }}
                    />
                  </div>
                </div>

                <p className="text-xs text-gray-400 mt-4">
                  Mis à jour aujourd’hui • DZD
                </p>
              </div>
            </div>
          ))}
        </div>


      </div>
    </section>
  );
}

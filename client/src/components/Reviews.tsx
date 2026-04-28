export default function Reviews() {
  const reviewStats = [
    { value: "10,000+", label: "Employees Managed" },
    { value: "80%", label: "Less Paperwork" },
    { value: "12hrs+", label: "Saved Weekly Per HR Team" },
    { value: "99.9%", label: "Uptime Guaranteed" },
  ];
  return (
    <section className="lg:max-w-[1280px] lg:mx-auto mt-7 rounded-sm py-7">
      <div className="grid grid-cols-2 lg:grid-cols-4 items-center">
        {reviewStats.map((item, index) => {
          return (
            <div className="flex flex-col items-center py-4 lg:py-0" key={index} >
              <h3 className="text-xl md:text-6xl font-semibold leading-none text-text-black">{item.value}</h3>
              <p className="mt-3 text-xs lg:text-base text-text-dark-gray w-[150px] max-h-[10px] text-center">{item.label}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

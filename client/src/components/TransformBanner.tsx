import Image from "next/image";
const TransformBanner = () => {
  return (
    <div className="py-13 px-[64px]">
      <div className="bg-[#0F172A] rounded-3xl pt-10 pl-10 flex items-center justify-between shadow-[0_10px_30px_#0000001A]">
        <div className="text-white max-w-[50%]">
          <h2 className="font-bold text-5xl leading-tight">
            Ready to Transform How You{" "}
            <span className="text-text-blue-secondary">Manage</span> People?
          </h2>
          <p className="pt-3 py-8 text-text-primary text-base">Join thousands of HR teams who have already moved from spreadsheets and scattered tools to one complete platform.</p>
          <button className="bg-white px-6 py-3 text-text-blue-primary rounded-[100px] font-medium">Book a Demo</button>
        </div>

        <div className="max-w-[50%] flex justify-end">
          <Image
            src="/assets/transform-img/transform-img.png"
            alt="transform-img"
            width={500}
            height={400}
            className="rounded-br-3xl"
            priority
          />
        </div>

      </div>
    </div>
  );
};

export default TransformBanner;
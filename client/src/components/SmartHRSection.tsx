import Image from "next/image";
import mobileImg from "../../public/assets/hr-section-img/mobiles-img.png";
import chartImg from "../../public/assets/hr-section-img/chart.png";
import powerImg from "../../public/assets/hr-section-img/power.png";
import eyeImg from "../../public/assets/hr-section-img/eye.png";

const smartFeatures = [
    {
        iconSrc: powerImg,
        iconAlt: "Automated workflows",
        title: "Automated Workflows",
        description:
            "Leave requests, asset approvals, and payroll run on autopilot. No manual follow-ups.",
    },
    {
        iconSrc: eyeImg,
        iconAlt: "Role-based intelligence",
        title: "Role-Based Intelligence",
        description: "Every user sees exactly what they need. Dashboards adapt automatically to each role",
    },
    {
        iconSrc: chartImg,
        iconAlt: "Real-time people insights",
        title: "Real-Time People Insights",
        description:
            "Attendance trends, performance dips, and leave patterns surface before they become problems.",
    },
];

const SmartHRSection = () => {
    return (
        <section className="mt-8 w-full py-8 bg-bg-secondary">
            <div className="mx-auto md:flex w-full max-w-[1280px] flex-col gap-11 px-6 md:flex-row md:items-center md:justify-between md:px-16">
                <div className="md:max-w-[510px] w-full">
                    <h2 className="text-lg font-semibold leading-[150%] text-text-black text-center md:text-left">
                        HR That Thinks Ahead.
                    </h2>
                    <p className="mt-3 text-sm leading-[160%] text-text-dark-gray text-center md:text-left">
                        Workconnect.ai doesn't just store your data - it uses it. Automated
                        workflows, real-time insights, and role-based intelligence mean your
                        HR team spends zero time on busywork and full time on people.
                    </p>

                    <div className="mt-7 space-y-5">
                        {smartFeatures.map((feature, i) => (
                            <div key={i} className="flex items-start gap-3">
                                <Image
                                    src={feature.iconSrc}
                                    alt={feature.iconAlt}
                                    width={32}
                                    height={32}
                                    className="mt-0.5"
                                    priority

                                />
                                <div>
                                    <h3 className="text-xl font-medium leading-[125%] text-text-black">
                                        {feature.title}
                                    </h3>
                                    <p className="mt-2 text-base leading-[150%] text-[#4f5863] font-normal">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>

                        <button
                            type="button"
                            className="mt-8 md:inline-flex min-w-[132px] md:items-center md:justify-center gap-2 rounded-lg bg-text-black px-5 py-2.5 md:text-base text-xs text-white hover:bg-[#1f1f1f] block mx-auto my-4"
                        >
                            Learn More
                            <span className="float-end md:w-6 md:h-6 w-2 h-2">›</span>
                        </button>
                </div>

                <div className="w-full max-w-[602px]">
                    <Image
                        src={mobileImg}
                        alt="HR analytics and mobile dashboards"
                        className="h-auto w-full rounded-xl object-cover"
                        priority
                    />
                </div>
            </div>
        </section>
    );
};

export default SmartHRSection;
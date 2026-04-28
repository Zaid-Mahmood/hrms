import Image from "next/image";
import box from "../../public/assets/setup-img/box.png";
import logo from "../../public/assets/setup-img/logo.png";
import rocket from "../../public/assets/setup-img/rocket.png";

const steps = [
  {
    icon: rocket,
    title: "Sign Up",
    description:
      "Create Your Company Account Register your company, set your domain, pick a plan, and activate your account in one go.",
  },
  {
    icon: logo,
    title: "Add Your Team",
    description:
      "Bring Your People In Invite employees, assign departments, set roles and permissions - everything configured your way.",
  },
  {
    icon: box,
    title: "Manage Everything",
    description:
      "Run HR From One Place Attendance, payroll, leave, assets, and performance - all live in one dashboard from day one.",
  },
];

const Setup = () => {
  return (
    <section className="w-full py-13">
      <div className="mx-auto w-full lg:max-w-[1280px] px-13 md:px-13">
        <h2 className="text-[42px] text-center md:text-left font-semibold leading-[125%] text-text-black">
          Up and Running in Minutes
        </h2>
        <p className="mt-3 text-center md:text-left text-[13px] leading-[160%] text-[#6f6f6f]">
          No lengthy setup. No training required. Just sign up, add your team,
          and go.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-13">
          {steps.map((step) => (
            <article key={step.title} className="md:max-w-[350px] w-full text-center md:text-left">
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#edf2f7]">
                <Image
                  src={step.icon}
                  alt={step.title}

                  width={60}
                  height={60}
                  priority
                />
              </div>
              <h3 className="mt-8 text-2xl font-medium leading-[125%] text-text-black text-center md:text-left">
                {step.title}
              </h3>
              <p className="mt-3 text-base leading-[150%] text-[#5f5f5f] text-center md:text-left">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Setup;

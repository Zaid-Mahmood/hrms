import Image from "next/image";
import CardImg from "../../public/assets/cards/cards.png";

const cards = [
  {
    title: "Employee Management",
    description:
      "Add, edit, and organize all employee records, departments, and designations from one place.",
  },
  {
    title: "Attendance & Geo-Fencing",
    description:
      "GPS-based check-ins and check-outs. See who is in, who is out, in real time.",
  },
  {
    title: "Leave Management",
    description:
      "Employees apply, managers approve, HR tracks - one automated flow. No emails, no chasing.",
  },
  {
    title: "Employee Management",
    description:
      "Add, edit, and organize all employee records, departments, and designations from one place.",
  },
  {
    title: "Attendance & Geo-Fencing",
    description:
      "GPS-based check-ins and check-outs. See who is in, who is out, in real time.",
  },
  {
    title: "Leave Management",
    description:
      "Employees apply, managers approve, HR tracks - one automated flow. No emails, no chasing.",
  },
];

const Cards = () => {
  return (
    <section className="mx-auto w-full max-w-[1280px] px-16 pb-10 mt-[52px]">
      <h2 className="text-3xl font-semibold text-text-black">
        One System.
        <br />
        Every HR Function.
      </h2>
      <p className="max-w-[750px] text-[14px] text-text-dark-gray">
        From onboarding to payroll to performance - Workconnect.ai covers every
        step of the employee lifecycle.
      </p>

      <div className="mt-11 grid grid-cols-1 gap-[24px] md:grid-cols-3">
        {cards.map((card) => (
          <article
            key={card.title}
            className="flex flex-col gap-2 rounded-[30px] border-[0.5px] border-border-secondary bg-white px-4 pt-2 pb-4 shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]"
          >
            <div
              className="rounded-[30px] border-[0.5px] border-text-primary  p-7 shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] bg-text-primary"
            >
              <Image
                src={CardImg}
                alt={card.title}
                className="h-auto w-full rounded-lg object-cover"
          priority

              />
            </div>
            <h3 className="mt-4 text-[20px] font-medium leading-[150%] text-text-black">
              {card.title}
            </h3>
            <p className="text-base leading-[150%] text-text-dark-gray font-normal">
              {card.description}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Cards;
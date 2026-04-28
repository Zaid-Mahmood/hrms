import Image, { StaticImageData } from "next/image";
import { Button } from "@mui/material";
import NorthEastIcon from "@mui/icons-material/NorthEast";

type BannerProps = {
  title: React.ReactNode;
  description: string;
  image: StaticImageData;
};

export default function Banner({ title, description, image }: BannerProps) {
  return (
    <section className="w-full bg-white lg:max-w-[1280px] lg:mx-auto">
      <div className="mx-auto flex w-full flex-col lg:flex-row items-center gap-8 lg:gap-[44px] px-4 sm:px-6 md:px-10 lg:pl-[64px] lg:pr-[76px] pt-10 lg:pt-14">

        {/* TEXT SECTION */}
        <div className="w-full text-center md:text-left">
          <h1 className="text-[28px] sm:text-[36px] lg:text-[48px] font-bold leading-[150%] text-[#111827] h-auto lg:h-[144px]">
            {title}
          </h1>

          <p className="mt-3 text-[16px] sm:text-[18px] lg:text-[20px] font-[500] leading-[150%] text-text-secondary w-full lg:w-[485px] h-auto lg:h-[90px]">
            {description}
          </p>

          <div className="mt-6 lg:mt-8 flex flex-col items-center md:flex-row md:items-center gap-3 sm:gap-4">
            <Button
              variant="contained"
              disableElevation
              endIcon={<NorthEastIcon sx={{ fontSize: "0.9rem" }} />}
              sx={{
                backgroundColor: "var(--text-blue-secondary)",
                color: "var(--background-primary)",
                borderRadius: "8px",
                textTransform: "none",
                fontSize: "16px",
                px: 2.5,
                py: 1,
                width:  { xs: "100%", sm: "fit-content" },
              }}
            >
              Get Started
            </Button>

            <Button
              variant="outlined"
              sx={{
                borderColor: "#111827",
                color: "#111827",
                borderRadius: "8px",
                textTransform: "none",
                fontSize: "16px",
                px: 2.5,
                py: 1,
                width:  { xs: "100%", sm: "fit-content" },
              }}
            >
              Learn More
            </Button>
          </div>
        </div>

        {/* IMAGE SECTION */}
        <div className="w-full flex justify-center lg:justify-end">
          <Image
            src={image}
            alt="banner"
            className="w-full max-w-[400px] sm:max-w-[500px] lg:max-w-[661px] h-auto"
            priority
          />
        </div>
      </div>
    </section>
  );
}
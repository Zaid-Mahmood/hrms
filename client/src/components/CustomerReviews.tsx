"use client";

import Image from "next/image";
import { useState, useEffect } from "react";

import pf1 from "../../public/assets/reviews-img/pf-1.png";
import pf2 from "../../public/assets/reviews-img/pf-2.png";
import pf3 from "../../public/assets/reviews-img/pf-3.png";
import stars from "../../public/assets/reviews-img/stars.png";
import commas from "../../public/assets/reviews-img/commas.png";
import leftArrow from "../../public/assets/reviews-img/left-arrow.png";
import rightArrow from "../../public/assets/reviews-img/right-arrow.png";

const reviews = [
    {
        name: "Sarah Mitchell",
        role: "HR Director, Nova Group",
        quote: '"Workconnect.ai replaced four separate tools we were using..."',
        avatar: pf1,
    },
    {
        name: "James Okafor",
        role: "Operations Manager, InfiForce Ltd",
        quote: '"The geo-fencing attendance feature alone was worth the switch..."',
        avatar: pf2,
    },
    {
        name: "Priya Sharma",
        role: "Team Admin, BluePeak",
        quote: '"We onboarded our entire company in one afternoon..."',
        avatar: pf3,
    },
    {
        name: "Ali Khan",
        role: "CEO, TechFlow",
        quote:
            '"This tool completely transformed our workflow and saved hours daily."',
        avatar: pf1,
    },
    {
        name: "John Smith",
        role: "Manager, SoftEdge",
        quote:
            '"Highly recommended for any growing company managing teams."',
        avatar: pf2,
    },
];

const CustomerReviews = () => {
    const [index, setIndex] = useState<number>(0);
    const [isMobile, setIsMobile] = useState<boolean>(false);

    const next = () => {
        setIndex((prev) => (prev + 1) % reviews.length);
    };

    const prev = () => {
        setIndex((prev) =>
            prev === 0 ? reviews.length - 1 : prev - 1
        );
    };
    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768);
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <section className="w-full py-13 lg:max-w-[1280px] lg:mx-auto">
            <div className="mx-[24px] md:mx-0">

                {/* HEADER */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:mx-[64px]">
                    <div>
                        <h2 className="md:text-[42px] text-sm font-semibold text-text-black md:text-left text-center">
                            What Our Customers Say
                        </h2>
                        <p className="mt-2 text-[13px] text-[#6f6f6f] md:text-left text-center">
                            Real feedback from the teams using Workconnect.ai
                        </p>
                    </div>

                    {/* Desktop Buttons */}
                    <div className="hidden md:flex gap-2">
                        <button
                            onClick={prev}
                            className="cursor-pointer h-9 w-9 flex items-center justify-center rounded-full bg-[#1292E5]"
                        >
                            <Image src={leftArrow} alt="left arrow" width={16} height={16} priority />
                        </button>

                        <button
                            onClick={next}
                            className="cursor-pointer h-9 w-9 flex items-center justify-center rounded-full bg-[#1292E5]"
                        >
                            <Image src={rightArrow} alt="right arrow" width={16} height={16} priority />
                        </button>
                    </div>
                </div>

                {/* CAROUSEL */}
                <div className="mt-6 overflow-hidden md:ml-[64px] md:mr-0">
                    <div
                        className="flex gap-4 md:gap-6 transition-transform duration-500"
                        style={{
                            transform: `translateX(-${index * (isMobile ? 100 : 33.33)}%)`,
                        }}
                    >
                        {reviews.map((review) => (
                            <div
                                key={review.name}
                                className="w-full md:w-[40%] flex-shrink-0"
                            >
                                <div className="rounded-2xl border border-border-primary p-5 shadow-sm h-full bg-[#F8F8F8]">

                                    <div className="flex justify-between items-center">
                                        <div className="flex items-center gap-3">
                                            <Image
                                                src={review.avatar}
                                                alt={review.name}
                                                width={48}
                                                height={48}
                                                className="rounded-full"
                                                priority
                                            />
                                            <div>
                                                <h3 className="text-xl font-medium text-text-black">
                                                    {review.name}
                                                </h3>
                                                <p className="text-[12px] text-gray-500">
                                                    {review.role}
                                                </p>
                                            </div>
                                        </div>

                                        <Image
                                            src={commas}
                                            alt="quote"
                                            width={20}
                                            height={16}
                                            priority
                                        />
                                    </div>

                                    <div className="mt-3 flex items-center gap-2">
                                        <Image src={stars} alt="stars" width={82} height={14} priority />
                                        <span className="text-gray-500">5.0</span>
                                    </div>

                                    <p className="mt-8 text-base text-text-secondary">
                                        {review.quote}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* MOBILE BUTTONS (already correct) */}
                <div className="flex md:hidden justify-center gap-3 mt-6">
                    <button
                        onClick={prev}
                        className="cursor-pointer h-9 w-9 flex items-center justify-center rounded-full bg-[#1292E5]"
                    >
                        <Image src={leftArrow} alt="left arrow" width={16} height={16} priority />
                    </button>

                    <button
                        onClick={next}
                        className="cursor-pointer h-9 w-9 flex items-center justify-center rounded-full bg-[#1292E5]"
                    >
                        <Image src={rightArrow} alt="right arrow" width={16} height={16} priority />
                    </button>
                </div>

            </div>
        </section>
    );
};

export default CustomerReviews;
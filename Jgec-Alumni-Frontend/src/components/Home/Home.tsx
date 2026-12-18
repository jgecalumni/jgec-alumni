"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import Image from "next/image";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useAllScholarshipsQuery } from "@/store/feature/scholarship-feature";
import Loading from "@/app/Loader";

gsap.registerPlugin(ScrollTrigger);

const Home: React.FC = () => {
	const containerRef = useRef<HTMLDivElement>(null);
	const { data, isLoading } = useAllScholarshipsQuery({
		page: 1,
		search: "",
	});

	useEffect(() => {
		if (isLoading || !containerRef.current) return;
		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

		const ctx = gsap.context(() => {
			gsap.from(".home-president-img", {
				y: 24,
				opacity: 0,
				duration: 0.75,
				ease: "power3.out",
			});

			gsap.from(".home-president-copy > *", {
				y: 18,
				opacity: 0,
				duration: 0.65,
				stagger: 0.08,
				ease: "power3.out",
				delay: 0.1,
			});

			gsap.from(".home-scholarships-block", {
				y: 28,
				opacity: 0,
				duration: 0.7,
				ease: "power3.out",
				scrollTrigger: {
					trigger: ".home-scholarships-section",
					start: "top 82%",
					once: true,
				},
			});
		}, containerRef);

		return () => ctx.revert();
	}, [isLoading]);

	if (isLoading) return <Loading />;

	return (
		<div ref={containerRef} className="w-full">
			{/* President's Message */}
			<section className="w-full bg-white py-16 md:py-24 px-4 sm:px-6 lg:px-8 border-b border-neutral-200">
				<div className="max-w-6xl mx-auto flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-16">
					{/* Portrait */}
					<div className="home-president-img w-full max-w-sm lg:w-1/3 shrink-0 relative group mx-auto lg:mx-0">
						<div className="w-full aspect-[4/5] rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-50">
							<Image
								src="/assets/Members/DilipKumarRoy.jpg"
								alt="President Dilip Kumar Roy, 1984"
								width={400}
								height={500}
								className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
								priority
							/>
						</div>
					</div>

					{/* Message */}
					<div className="home-president-copy text-left flex-1 lg:pt-2 max-w-[65ch]">
						<h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-[-0.02em] mb-6">
							Message from the President
						</h2>

						<div className="text-[15px] lg:text-[16px] text-neutral-600 space-y-4 leading-relaxed">
							<p className="text-lg md:text-xl font-bold text-neutral-900">
								Dear Alumni and Friends,
							</p>
							<p>
								It is an honor to welcome you to the official website of the
								Jalpaiguri Government Engineering College Alumni Association.
								Our alma mater has been a pillar of excellence, shaping
								engineers who have made a mark across industries and continents.
								As proud alumni, we carry forward its legacy, strengthening bonds
								and creating opportunities for the generations to come.
							</p>
							<p>
								Through this platform, we aim to foster connections, celebrate
								achievements, and extend support to both our fellow alumni and
								the budding engineers of JGEC. Whether it’s professional
								networking, mentorship, or collaborative initiatives, your
								involvement makes a difference.
							</p>
							<p>
								Let us continue to uphold the values of our college and
								contribute to its growth. Together, we can inspire, innovate,
								and make a lasting impact.
							</p>
						</div>

						<div className="mt-8 border-t border-neutral-200 pt-5 space-y-1">
							<p className="text-neutral-500 italic text-sm">
								With warm regards,
							</p>
							<p className="font-bold text-lg text-neutral-900">
								Dilip Kumar Roy, 1984
							</p>
							<p className="text-primary font-semibold text-xs uppercase tracking-wider">
								President, JGEC Alumni Association
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Featured Scholarships */}
			<section className="home-scholarships-section bg-primary w-full py-14 md:py-20 px-4 sm:px-6 lg:px-8">
				<div className="home-scholarships-block w-full max-w-6xl mx-auto">
					<div className="text-center mb-8 md:mb-12 max-w-3xl mx-auto">
						<h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-[-0.02em]">
							Featured Scholarships
						</h2>
						<p className="text-white/90 font-medium mt-3 text-[15px] md:text-lg leading-relaxed">
							Empowering the next generation of engineers. The JGEC Alumni
							Association is proud to support our brightest minds through
							various scholarship programs funded by our generous alumni network.
						</p>
					</div>

					<Swiper
						slidesPerView={1}
						spaceBetween={30}
						loop={true}
						autoplay={{ delay: 5000, disableOnInteraction: false }}
						modules={[Navigation, Autoplay]}
						className="mySwiper px-2 pb-14"
					>
						{data?.scholarships.map((ele: any, index: number) => (
							<SwiperSlide key={ele.id || index} className="pt-2 pb-6 px-2">
								<div className="w-full bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 flex flex-col sm:flex-row items-center sm:items-start gap-6 p-6 md:p-10 mx-auto max-w-4xl transition-colors hover:bg-white/15">
									<div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-full bg-white flex items-center justify-center overflow-hidden p-3 border-2 border-white/30">
										<Image
											src={ele.providerImage}
											alt={ele.providerName}
											width={112}
											height={112}
											className="w-full h-full object-contain"
										/>
									</div>

									<div className="flex flex-col items-center sm:items-start text-center sm:text-left flex-1 gap-2.5 text-white">
										<h3 className="text-xl md:text-2xl font-bold leading-snug">
											{ele.name}
										</h3>
										<p className="font-medium text-white/90 text-sm md:text-base">
											Sponsored by{" "}
											<span className="font-bold text-[#c4eb80]">
												{ele.providerName}
											</span>
										</p>
										<p className="text-sm md:text-base text-white/90 leading-relaxed max-w-2xl">
											{ele.subtitle}
										</p>
									</div>
								</div>
							</SwiperSlide>
						))}
						<SwiperButtons />
					</Swiper>
				</div>
			</section>
		</div>
	);
};

const SwiperButtons = () => {
	const swiper = useSwiper();
	return (
		<div className="flex justify-end items-center gap-2 sm:absolute bottom-0 right-4 sm:right-0 z-50 pe-4">
			<button
				type="button"
				aria-label="Previous scholarship"
				onClick={() => swiper.slidePrev()}
				className="bg-white/15 hover:bg-white/25 border border-white/20 transition-colors text-white p-3 text-base rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
			>
				<FaChevronLeft />
			</button>

			<button
				type="button"
				aria-label="Next scholarship"
				onClick={() => swiper.slideNext()}
				className="bg-white/15 hover:bg-white/25 border border-white/20 transition-colors text-white p-3 text-base rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
			>
				<FaChevronRight />
			</button>
		</div>
	);
};

export default Home;

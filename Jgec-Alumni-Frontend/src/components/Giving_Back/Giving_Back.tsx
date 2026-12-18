"use client";

import React from "react";
import Link from "next/link";
import {
	Download,
	Eye,
	Building2,
	Users,
	Leaf,
	BedDouble,
	Mic,
	MapPin,
	Target,
	FileText,
} from "lucide-react";
import { motion, MotionConfig, type Variants } from "framer-motion";
import { useGetAllGivingBackDocsQuery } from "@/store/feature/document-feature";
import Loading from "@/app/Loader";
import SectionHeader from "../section-header";

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const listVariants: Variants = {
	hidden: { opacity: 0 },
	show: {
		opacity: 1,
		transition: { staggerChildren: 0.06 },
	},
};

const cardVariants: Variants = {
	hidden: { opacity: 0, y: 16 },
	show: {
		opacity: 1,
		y: 0,
		transition: { duration: 0.45, ease: EASE },
	},
};

const FEATURES = [
	{
		icon: MapPin,
		title: "Jalpaiguri, West Bengal",
		description:
			'In a testament to alumni spirit, the Jalpaiguri Government Engineering College (JGEC) Alumni Association has constructed a unique facility named "Kanchenjunga" on campus. This three-story building serves a dual purpose: a convention center fostering industry-academia interaction and a guest house offering affordable accommodation.',
	},
	{
		icon: Building2,
		title: "A Dream Realized by Dedicated Alumni",
		description:
			"The project is the brainchild of Alumni Association. Notably, the land for the project was a private plot within the campus, purchased by the Alumni Association with the generous financial support of another alumnus, Mr. Premangshu Ghosh'79'.",
	},
	{
		icon: Users,
		title: "Beyond Bricks and Mortar",
		description:
			"A Platform for Growth: Kanchenjunga transcends its physical structure. The center will host diverse extracurricular activities and soft skill development programs for engineering students. Jyoti, an educational center for underprivileged children run by JGEC students, is already utilizing Kanchenjunga.",
	},
	{
		icon: Leaf,
		title: "Giving Back & Sustainability",
		description:
			"During the COVID-19 pandemic, Kanchenjunga supported 55 underprivileged families. Furthermore, the Alumni Association initiated a research-based composting program utilizing food waste from hostels, actively engaging students and promoting sustainable practices.",
	},
	{
		icon: BedDouble,
		title: "Affordable Comfort for Visitors",
		description:
			"Seven well-appointed guest rooms with air conditioning are operational. They provide a comfortable, affordable stay for visitors including guardians of current students (around Rs. 1,000/night with waivers for economically disadvantaged backgrounds).",
	},
	{
		icon: Mic,
		title: "A State-of-the-Art Convention Center",
		description:
			"Equipped for conferences, seminars, workshops, and industry-academia interactions, Kanchenjunga connects experienced alumni and corporate leaders directly with current students.",
	},
];

const PURPOSE_POINTS = [
	"Reconnect all the ex-students with the campus.",
	"Perform student-centric activities at JGEC Campus to support the maximum number of present students.",
	"Create a platform where all different JGEC groups get a 'home' at the campus and can function together at their own pace.",
];

const Giving_Back = () => {
	const { data: docsData, isLoading: docsLoading } =
		useGetAllGivingBackDocsQuery({});

	if (docsLoading) {
		return <Loading />;
	}

	const handleDownload = async (url: string, filename: string) => {
		try {
			const response = await fetch(url);
			const blob = await response.blob();
			const link = document.createElement("a");
			link.href = URL.createObjectURL(blob);
			link.download = filename || "download.pdf";
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
			URL.revokeObjectURL(link.href);
		} catch (error) {
			console.error("Download failed:", error);
		}
	};

	const docs = docsData?.response || [];

	return (
		<MotionConfig reducedMotion="user">
		<div className="w-full bg-[#edf1f4] text-neutral-900">
			<SectionHeader
				highlightTitle="Giving"
				normalTitle="Back"
				description="What can you donate to your alma mater? Empower the next generation and strengthen our community."
			/>

			{/* Band 1: Kanchenjunga Spotlight */}
			<section className="w-full bg-white border-b border-neutral-200 px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
				<div className="max-w-7xl mx-auto space-y-10">
					<div className="max-w-3xl space-y-3">
						<h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-[-0.02em]">
							Multipurpose &ldquo;Kanchenjunga&rdquo;
						</h2>
						<p className="text-neutral-600 text-[15px] leading-relaxed max-w-[65ch]">
							A hub for learning, collaboration, and community. Built by the
							Alumni Association to enrich the lives of students and serve as a
							beacon of opportunity in North Bengal.
						</p>
					</div>

					<motion.div
						variants={listVariants}
						initial="hidden"
						whileInView="show"
						viewport={{ once: true, amount: 0.15 }}
						className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
					>
						{FEATURES.map((feature) => {
							const Icon = feature.icon;
							return (
								<motion.div
									key={feature.title}
									variants={cardVariants}
									whileHover={{ y: -3 }}
									transition={{ duration: 0.2, ease: EASE }}
									className="bg-[#fafbfd] p-6 rounded-2xl border border-neutral-200 hover:border-primary/40 flex flex-col gap-3.5 transition-colors"
								>
									<div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
										<Icon className="w-5 h-5" />
									</div>
									<h3 className="text-base font-bold text-neutral-900">
										{feature.title}
									</h3>
									<p className="text-sm text-neutral-600 leading-relaxed">
										{feature.description}
									</p>
								</motion.div>
							);
						})}
					</motion.div>
				</div>
			</section>

			{/* Band 2: Vision & Clear Purpose */}
			<section className="w-full bg-primary text-white px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
				<motion.div
					initial={{ opacity: 0, y: 18 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.2 }}
					transition={{ duration: 0.5, ease: EASE }}
					className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start"
				>
					<div className="lg:col-span-4 space-y-3">
						<h2 className="text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] leading-snug">
							The Vision That Started It All
						</h2>
						<p className="text-white/85 text-sm leading-relaxed">
							How alumni across the globe reconnected to build a lasting home for
							students and graduates.
						</p>
					</div>

					<div className="lg:col-span-8 space-y-6 text-white/90 text-[15px] leading-relaxed max-w-[65ch]">
						<p>
							About 14 years ago, when the Alumni Association at the JGEC campus
							was at its forming stage, there was no visibility into how
							impactful it would be. While there were official procedures, this
							type of organization becomes successful only through the active
							participation of the right stakeholders.
						</p>

						<div className="bg-white/10 border border-white/15 rounded-2xl p-6 space-y-4">
							<h3 className="text-base font-bold text-white flex items-center gap-2">
								<Target className="w-4 h-4 text-[#c4eb80]" />
								<span>Our Clear Purpose</span>
							</h3>
							<ul className="space-y-3">
								{PURPOSE_POINTS.map((item, i) => (
									<li key={i} className="flex gap-3 items-start text-sm">
										<span className="shrink-0 w-5 h-5 rounded-full bg-white/20 text-white flex items-center justify-center font-bold text-xs mt-0.5 tabular-nums">
											{i + 1}
										</span>
										<span className="text-white/95">{item}</span>
									</li>
								))}
							</ul>
						</div>

						<p>
							The biggest challenge was raising awareness among ex-students
							scattered across the globe. The Alumni Association decided to
							utilize digital platforms to their fullest potential. Even in the
							early days of social media (2011), the foresight to use digital
							media—including blogs and emerging social networks—helped
							reintegrate countless alumni with their beloved campus.
						</p>
					</div>
				</motion.div>
			</section>

			{/* Band 3: Important Documents */}
			{docs.length > 0 && (
				<section className="w-full bg-[#edf1f4] px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
					<div className="max-w-7xl mx-auto space-y-6">
						<h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-[-0.02em]">
							Important Documents{" "}
							<span className="text-base font-medium text-neutral-500 tabular-nums">
								({docs.length})
							</span>
						</h2>

						<motion.div
							variants={listVariants}
							initial="hidden"
							whileInView="show"
							viewport={{ once: true, amount: 0.15 }}
							className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
						>
							{docs.map((item: any) => (
								<motion.div
									key={item.id || item.title}
									variants={cardVariants}
									whileHover={{ y: -2 }}
									transition={{ duration: 0.2, ease: EASE }}
									className="flex flex-col justify-between gap-4 p-4 rounded-2xl border border-neutral-200 bg-white hover:border-primary/40 transition-colors"
								>
									<div className="flex items-start gap-3">
										<div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0">
											<FileText className="w-5 h-5" />
										</div>
										<p className="font-semibold text-sm text-neutral-900 leading-snug line-clamp-2">
											{item.title}
										</p>
									</div>

									<div className="flex items-center gap-2 pt-2 border-t border-neutral-100">
										<Link
											href={item.link}
											target="_blank"
											rel="noopener noreferrer"
											className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-primary/10 text-primary hover:bg-primary/20 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
										>
											<Eye className="w-3.5 h-3.5" />
											<span>View</span>
										</Link>
										<button
											type="button"
											onClick={() =>
												handleDownload(item.link, `${item.title}.pdf`)
											}
											className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-primary text-white hover:bg-primary/90 text-xs font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
										>
											<Download className="w-3.5 h-3.5" />
											<span>Download</span>
										</button>
									</div>
								</motion.div>
							))}
						</motion.div>
					</div>
				</section>
			)}
		</div>
		</MotionConfig>
	);
};

export default Giving_Back;

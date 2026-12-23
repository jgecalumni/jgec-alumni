"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar, GraduationCap, Heart, Quote, ArrowRight } from "lucide-react";
import { FEATURED_TRIBUTES } from "./tributes";

const Remembrance = () => {
	const sortedTributes = useMemo(
		() =>
			[...FEATURED_TRIBUTES].sort(
				(a, b) =>
					new Date(b.departedDate).getTime() - new Date(a.departedDate).getTime()
			),
		[]
	);

	const [latestTribute, ...otherTributes] = sortedTributes;

	return (
		<div className="min-h-screen bg-[#edf1f4] text-neutral-900 pt-[6.5rem] lg:pt-[8.5rem] pb-20 px-4 sm:px-6 lg:px-8 relative overflow-x-clip">
			{/* Soft site-aligned ambient glow */}
			<div
				aria-hidden="true"
				className="pointer-events-none absolute top-20 left-1/2 -translate-x-1/2 w-[38rem] h-[18rem] rounded-full bg-primary/10 blur-3xl"
			/>

			<main className="relative max-w-6xl mx-auto space-y-12">
				{/* Tribute Masthead */}
				<header className="text-center max-w-2xl mx-auto space-y-4">
					<div className="flex justify-center">
						<Image
							src="/Logo.webp"
							alt="JGEC Alumni Association"
							width={64}
							height={64}
							className="w-14 h-14 object-contain"
							priority
						/>
					</div>

					<p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
						The JGEC Alumni Association
					</p>

					<h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold italic text-neutral-900 tracking-[-0.02em]">
						In Remembrance
					</h1>

					<div className="flex items-center justify-center gap-3">
						<span className="h-px w-16 bg-gradient-to-r from-transparent to-primary/50" />
						<Heart className="w-4 h-4 text-primary fill-primary/15" />
						<span className="h-px w-16 bg-gradient-to-l from-transparent to-primary/50" />
					</div>

					<p className="text-sm sm:text-base text-neutral-600 italic leading-relaxed">
						Honoring the lives, contributions, and enduring legacy of our departed
						alumni, faculty, and mentors.
					</p>
				</header>

				{/* Latest Tribute Spotlight */}
				{latestTribute && (
					<Link
						href={`/remembrance/${latestTribute.id}`}
						className="group relative bg-white rounded-2xl border border-neutral-200 hover:border-primary/40 shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden grid grid-cols-1 md:grid-cols-12"
					>
						<span
							aria-hidden="true"
							className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-primary/80 via-[#c4eb80] to-primary/80"
						/>

						<div className="md:col-span-5 bg-neutral-50 p-5 sm:p-7 flex items-center justify-center border-b md:border-b-0 md:border-r border-neutral-200">
							<div className="p-2 bg-white border border-neutral-200 rounded-xl shadow-sm w-full max-w-xs">
								<Image
									src={latestTribute.image}
									alt={`In Remembrance of ${latestTribute.name}`}
									width={480}
									height={640}
									className="w-full h-auto max-h-[380px] rounded-lg object-contain"
									priority
								/>
							</div>
						</div>

						<div className="md:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-5">
							<div className="space-y-2">
								<span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-[11px] font-semibold uppercase tracking-wider">
									<Heart className="w-3 h-3" />
									Latest Tribute
								</span>
								<h2 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-900 group-hover:text-primary transition-colors">
									{latestTribute.name}
								</h2>
								<div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm text-neutral-600 font-medium">
									<span className="inline-flex items-center gap-1.5">
										<GraduationCap className="w-4 h-4 text-primary shrink-0" />
										{latestTribute.department}
									</span>
									<span className="inline-flex items-center gap-1.5 tabular-nums">
										<Calendar className="w-4 h-4 text-primary shrink-0" />
										Departed: {latestTribute.departedDate}
									</span>
								</div>
							</div>

							<p className="text-[15px] sm:text-base text-neutral-700 leading-relaxed max-w-[60ch]">
								{latestTribute.message}
							</p>

							<div className="pt-4 border-t border-neutral-100 flex flex-wrap items-center justify-between gap-3">
								<p className="text-sm font-semibold italic text-primary">
									{latestTribute.closing}
								</p>
								<span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary/10 text-primary text-xs font-semibold tabular-nums group-hover:bg-primary group-hover:text-white transition-colors">
									<span>
										Read More
										{latestTribute.memories.length > 0
											? ` (${latestTribute.memories.length})`
											: ""}
									</span>
									<ArrowRight className="w-3.5 h-3.5" />
								</span>
							</div>
						</div>
					</Link>
				)}

				{/* Past Tributes Grid */}
				{otherTributes.length > 0 && (
					<section className="space-y-6">
						<div className="flex items-center gap-4">
							<h2 className="font-serif text-2xl font-bold text-neutral-900">
								Past Tributes
							</h2>
							<span className="h-px flex-1 bg-neutral-300" />
						</div>

						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
							{otherTributes.map((tribute) => (
								<Link
									key={tribute.id}
									href={`/remembrance/${tribute.id}`}
									className="group relative bg-white rounded-2xl border border-neutral-200 hover:border-primary/40 shadow-sm hover:shadow-md transition-all overflow-hidden flex flex-col"
								>
									<div className="bg-neutral-50 p-4 flex items-center justify-center border-b border-neutral-200">
										<div className="p-1.5 bg-white border border-neutral-200 rounded-xl w-full">
											<Image
												src={tribute.image}
												alt={`In Remembrance of ${tribute.name}`}
												width={420}
												height={560}
												className="w-full h-64 rounded-lg object-contain"
											/>
										</div>
									</div>

									<div className="p-5 flex flex-col flex-1 gap-3">
										<div className="space-y-1">
											<h3 className="font-serif text-xl font-bold text-neutral-900 group-hover:text-primary transition-colors">
												{tribute.name}
											</h3>
											<p className="text-xs text-neutral-600 font-medium">
												{tribute.department}
											</p>
											<p className="text-xs text-primary font-medium tabular-nums">
												Departed: {tribute.departedDate}
											</p>
										</div>

										<p className="text-sm text-neutral-700 leading-relaxed line-clamp-3">
											{tribute.message}
										</p>

										<div className="mt-auto pt-3 border-t border-neutral-100 flex items-center justify-between gap-2 text-xs">
											<span className="italic font-semibold text-primary truncate">
												{tribute.closing}
											</span>
											<span className="shrink-0 text-primary font-semibold inline-flex items-center gap-1">
												<span>Read</span>
												<ArrowRight className="w-3 h-3" />
											</span>
										</div>
									</div>
								</Link>
							))}
						</div>
					</section>
				)}

				{/* Closing Memorial Quote */}
				<footer className="max-w-2xl mx-auto text-center pt-6 space-y-3">
					<div className="flex items-center justify-center gap-3">
						<span className="h-px w-14 bg-gradient-to-r from-transparent to-primary/50" />
						<Quote className="w-4 h-4 text-primary" />
						<span className="h-px w-14 bg-gradient-to-l from-transparent to-primary/50" />
					</div>
					<p className="font-serif text-lg italic text-neutral-700">
						&ldquo;To live in hearts we leave behind is not to die.&rdquo;
					</p>
					<p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">
						The JGEC Alumni Association
					</p>
				</footer>
			</main>
		</div>
	);
};

export default Remembrance;

"use client";

import React, { use, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Calendar, GraduationCap, Heart, Quote } from "lucide-react";
import { FEATURED_TRIBUTES } from "@/components/Remembrance/tributes";

interface PageProps {
	params: Promise<{ id: string }>;
}

const ExpandableMemory: React.FC<{ text: string }> = ({ text }) => {
	const [expanded, setExpanded] = useState(false);
	const isLong = text.length > 520;
	const paragraphs = text.split("\n\n");

	return (
		<div className="space-y-4">
			<div
				className={`space-y-4 text-[15px] sm:text-base text-neutral-700 leading-relaxed max-w-[68ch] ${
					!expanded && isLong ? "line-clamp-[8]" : ""
				}`}
			>
				{paragraphs.map((para, i) => (
					<p key={i}>{para}</p>
				))}
			</div>
			{isLong && (
				<button
					type="button"
					onClick={() => setExpanded((prev) => !prev)}
					className="text-xs font-semibold text-primary hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
				>
					{expanded ? "Show less" : "Show more"}
				</button>
			)}
		</div>
	);
};

const RemembranceDetailPage = ({ params }: PageProps) => {
	const { id } = use(params);
	const tribute = FEATURED_TRIBUTES.find((item) => item.id === id);

	if (!tribute) {
		return (
			<div className="min-h-screen bg-[#edf1f4] pt-[8rem] pb-20 px-4 text-center">
				<div className="max-w-md mx-auto space-y-4">
					<h1 className="font-serif text-2xl font-bold text-neutral-900">
						Tribute Not Found
					</h1>
					<p className="text-sm text-neutral-600">
						The requested remembrance tribute could not be found.
					</p>
					<Link
						href="/remembrance"
						className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary text-white text-xs font-semibold hover:bg-primary/90 transition-colors"
					>
						<ArrowLeft className="w-3.5 h-3.5" />
						<span>Back to In Remembrance</span>
					</Link>
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-[#edf1f4] text-neutral-900 pt-[6.5rem] lg:pt-[8.5rem] pb-24 px-4 sm:px-6 lg:px-10">
			<main className="max-w-7xl mx-auto space-y-8">
				<Link
					href="/remembrance"
					className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-600 hover:text-primary transition-colors"
				>
					<ArrowLeft className="w-4 h-4" />
					<span>Back to In Remembrance</span>
				</Link>

				<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
					{/* Left: Photo & Tribute Summary (sticky, no outer card) */}
					<aside className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
						<div className="w-full max-w-md">
							<Image
								src={tribute.image}
								alt={`In Remembrance of ${tribute.name}`}
								width={560}
								height={740}
								className="w-full h-auto rounded-xl object-contain"
								priority
							/>
						</div>

						<div className="space-y-3 max-w-md">
							<span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-primary">
								<Heart className="w-3.5 h-3.5" />
								In Remembrance
							</span>
							<h1 className="font-serif text-3xl sm:text-4xl font-bold text-neutral-900 tracking-[-0.02em]">
								{tribute.name}
							</h1>
							<div className="flex flex-col gap-1.5 text-sm text-neutral-600 font-medium">
								<span className="inline-flex items-center gap-2">
									<GraduationCap className="w-4 h-4 text-primary shrink-0" />
									{tribute.department}
								</span>
								<span className="inline-flex items-center gap-2 tabular-nums">
									<Calendar className="w-4 h-4 text-primary shrink-0" />
									Departed: {tribute.departedDate}
								</span>
							</div>
							<p className="text-[15px] text-neutral-700 leading-relaxed pt-2">
								{tribute.message}
							</p>
							<p className="text-sm font-semibold italic text-primary pt-3 border-t border-neutral-300/70">
								{tribute.closing}
							</p>
						</div>
					</aside>

					{/* Right: Memoirs Side Column (open editorial layout, no cards) */}
					<section className="lg:col-span-7 lg:border-l lg:border-neutral-300/80 lg:pl-12 space-y-10">
						<div className="pb-4 border-b border-neutral-300/80">
							<h2 className="font-serif text-2xl sm:text-3xl font-bold text-neutral-900">
								Memoirs &amp; Messages from Friends
							</h2>
							<p className="text-xs font-semibold uppercase tracking-wider text-primary mt-1 tabular-nums">
								{tribute.memories.length}{" "}
								{tribute.memories.length === 1 ? "Memoir" : "Memoirs"}
							</p>
						</div>

						{tribute.memories.length === 0 ? (
							<p className="text-sm text-neutral-600 italic">
								No memoirs have been added yet.
							</p>
						) : (
							<div className="divide-y divide-neutral-300/70">
								{tribute.memories.map((note, idx) => (
									<article key={idx} className="py-6 first:pt-0 space-y-4">
										<header className="space-y-1.5">
											<div className="flex items-center gap-2 text-sm font-semibold text-primary">
												<Quote className="w-4 h-4 shrink-0" />
												<span>
													{note.author}
													{note.batch ? ` • ${note.batch}` : ""}
												</span>
											</div>
											{note.title && (
												<h3 className="font-serif text-xl sm:text-2xl font-bold text-neutral-900 leading-snug">
													{note.title}
												</h3>
											)}
										</header>
										<ExpandableMemory text={note.text} />
									</article>
								))}
							</div>
						)}
					</section>
				</div>
			</main>
		</div>
	);
};

export default RemembranceDetailPage;

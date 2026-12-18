"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";
import SectionHeader from "../section-header";
import { useAllScholarshipsQuery } from "@/store/feature/scholarship-feature";
import Loading from "@/app/Loader";
import toast from "react-hot-toast";
import { useGetAllScholDocsQuery } from "@/store/feature/document-feature";
import {
	Download,
	Eye,
	Search,
	X,
	FileText,
	ArrowRight,
	ChevronLeft,
	ChevronRight,
} from "lucide-react";

const GUIDELINES = [
	{
		title: "Selection Criteria",
		body: "Criteria (merit-based, need-based, etc.) are open to the sponsor’s choice. May be applied to any students from 1st to 4th year, or postgraduate aspirants.",
	},
	{
		title: "Interview Process",
		body: "Primarily based on a direct face-to-face or online interview conducted by the sponsor or designated senior members, generally during the AGM in August.",
	},
	{
		title: "Scholarship Amount",
		body: "The Scholarship amount is fully flexible and determined by the sponsor. There is no upper limit for the support you can provide.",
	},
	{
		title: "Disbursement",
		body: "Funds are collected annually and then disbursed directly to the selected students’ designated bank accounts.",
	},
];

const Scholarship = () => {
	const [page, setPage] = useState<number>(1);
	const [totalPages, setTotalPages] = useState<number>(1);
	const [searchQuery, setSearchQuery] = useState("");
	const [debouncedSearch, setDebouncedSearch] = useState("");

	useEffect(() => {
		const timer = setTimeout(() => {
			setDebouncedSearch(searchQuery);
			setPage(1);
		}, 450);
		return () => clearTimeout(timer);
	}, [searchQuery]);

	const { data: docsData, isLoading: docsLoading } = useGetAllScholDocsQuery({});

	const { data, error, isError, isLoading } = useAllScholarshipsQuery({
		page,
		search: debouncedSearch,
	});

	const filterData =
		data?.scholarships.filter((item) => item.isActive === true) || [];

	useEffect(() => {
		if (isError) {
			toast.error(
				(error as any)?.data?.message || "Failed to fetch scholarships"
			);
		}
		if (data) {
			setTotalPages(data?.totalPages || 1);
		}
	}, [data, isError, error]);

	if (isLoading && docsLoading) {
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
		<div className="w-full bg-[#edf1f4] text-neutral-900">
			<SectionHeader
				highlightTitle="Scholarships"
				normalTitle="Programs"
				description="We are committed to helping students achieve their academic goals by providing them with the necessary resources and scholarships."
			/>

			{/* Band 1: Origins, Objectives & Vision */}
			<section className="w-full bg-white border-b border-neutral-200 px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
				<div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
					<div className="lg:col-span-7 space-y-4">
						<h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-[-0.02em]">
							The Origins &amp; Growth
						</h2>
						<div className="space-y-4 text-neutral-600 text-[15px] leading-relaxed max-w-[65ch]">
							<p>
								The{" "}
								<strong className="font-bold text-neutral-900">
									Jalpaiguri Government Engineering College Alumni Association
									(JGECAA)
								</strong>{" "}
								began the Annual Scholarship for Scholastic Excellence in the year
								2013, spearheaded by two alumni—
								<strong className="font-bold text-neutral-900">
									Mr. Bibhas Bhowmik (CE, 1985)
								</strong>{" "}
								and{" "}
								<strong className="font-bold text-neutral-900">
									Mr. Premangshu Ghosh (EE, 1979)
								</strong>
								—under their unwavering vision and guidance.
							</p>
							<p>
								JGECAA initiated this academic aid program to support students of
								high calibre as well as those facing financial constraints but
								possessing strong potential to achieve their professional goals.
							</p>
							<p>
								What began in 2013 with two sponsors supporting two students from
								each discipline with an amount of{" "}
								<strong className="font-bold text-primary">
									(₹ 2 × 20,000) × 2 = ₹ 80,000 per annum
								</strong>
								, has now grown into a full-fledged scholarship program with over{" "}
								<strong className="font-bold text-primary">32 sponsors</strong> from
								India and abroad.
							</p>
							<p>
								These scholarships are in addition to the schemes provided by the
								West Bengal Government that have existed for many years.
							</p>
						</div>
					</div>

					<div className="lg:col-span-5 space-y-6">
						<div className="bg-[#edf1f4] rounded-2xl p-6 border border-neutral-200 space-y-2.5">
							<h3 className="text-lg font-extrabold text-neutral-900 tracking-[-0.01em]">
								Program Objectives
							</h3>
							<p className="text-neutral-700 text-[15px] leading-relaxed">
								The Alumni Association works tirelessly to ensure that alumni from
								all parts of India and the world come together for the upliftment
								and expansion of the current student community.
							</p>
						</div>

						<div className="bg-primary rounded-2xl p-6 text-white space-y-2.5">
							<h3 className="text-lg font-extrabold tracking-[-0.01em]">
								Our Vision
							</h3>
							<p className="text-white/95 text-[15px] leading-relaxed">
								JGECAA expects greater participation in such multidimensional and
								benevolent initiatives for the entire JGEC fraternity. With active
								participation from alumni across the globe, we aim to support an
								even larger cross-section of students in the coming years. Sponsors
								are encouraged to continue scholarships for 3–5 years to maximize
								impact.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Band 2: Sponsorship Guidelines */}
			<section className="w-full bg-[#edf1f4] border-b border-neutral-200 px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
				<div className="max-w-7xl mx-auto space-y-6">
					<h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-[-0.02em]">
						Sponsorship Guidelines
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
						{GUIDELINES.map((item) => (
							<div
								key={item.title}
								className="bg-white p-6 rounded-2xl border border-neutral-200 space-y-2.5"
							>
								<h3 className="font-bold text-base text-primary">
									{item.title}
								</h3>
								<p className="text-neutral-600 text-sm leading-relaxed">
									{item.body}
								</p>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Band 3: Available Scholarship Programs */}
			<section className="w-full bg-white border-b border-neutral-200 px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
				<div className="max-w-7xl mx-auto space-y-6">
					<div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-neutral-200">
						<h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-[-0.02em]">
							Scholarship Programs{" "}
							<span className="text-base font-medium text-neutral-500 tabular-nums">
								({filterData.length})
							</span>
						</h2>

						<div className="relative w-full sm:w-80">
							<Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400 w-4 h-4 pointer-events-none" />
							<input
								type="text"
								placeholder="Search scholarships..."
								aria-label="Search scholarships"
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-neutral-200 bg-white text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:border-primary transition-colors"
							/>
							{searchQuery && (
								<button
									type="button"
									onClick={() => setSearchQuery("")}
									aria-label="Clear search"
									className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700"
								>
									<X className="w-4 h-4" />
								</button>
							)}
						</div>
					</div>

					{filterData.length > 0 ? (
						<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
							{filterData.map((item) => (
								<Link
									key={item.id}
									href={`/scholarships/${item.id}`}
									className="group flex flex-col justify-between gap-4 p-5 rounded-2xl border border-neutral-200 bg-[#fafbfd] hover:border-primary/50 hover:bg-white transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
								>
									<div className="space-y-1.5">
										<h3 className="text-base font-bold text-neutral-900 group-hover:text-primary transition-colors line-clamp-2">
											{item.name}
										</h3>
										<p className="text-xs font-semibold text-primary uppercase tracking-wider">
											Sponsored by {item.providerName}
										</p>
										{item.subtitle && (
											<p className="text-sm text-neutral-600 line-clamp-2 pt-1">
												{item.subtitle}
											</p>
										)}
									</div>

									<div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-primary">
										<span>View &amp; Apply</span>
										<ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
									</div>
								</Link>
							))}
						</div>
					) : (
						<div className="flex flex-col items-center justify-center py-14 text-neutral-500 border border-neutral-200 rounded-2xl bg-[#fafbfd]">
							<Search className="w-10 h-10 mb-3 opacity-30" />
							<p className="font-semibold text-base text-neutral-900">
								No scholarships found
							</p>
							<p className="text-sm mt-1">
								Try adjusting your search query.
							</p>
						</div>
					)}

					{totalPages > 1 && (
						<div className="flex items-center justify-between pt-2 text-xs text-neutral-600">
							<span className="tabular-nums">
								Page <strong className="text-neutral-900">{page}</strong> of{" "}
								<strong className="text-neutral-900">{totalPages}</strong>
							</span>
							<div className="flex items-center gap-2">
								<button
									type="button"
									disabled={page <= 1}
									onClick={() => setPage(Math.max(1, page - 1))}
									className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-neutral-200 bg-white hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed"
								>
									<ChevronLeft className="w-3.5 h-3.5" />
									<span>Prev</span>
								</button>
								<button
									type="button"
									disabled={page >= totalPages}
									onClick={() => setPage(page + 1)}
									className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-neutral-200 bg-white hover:bg-neutral-50 disabled:opacity-40 disabled:cursor-not-allowed"
								>
									<span>Next</span>
									<ChevronRight className="w-3.5 h-3.5" />
								</button>
							</div>
						</div>
					)}
				</div>
			</section>

			{/* Band 4: Recipient Lists & Documents */}
			{docs.length > 0 && (
				<section className="w-full bg-[#edf1f4] px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
					<div className="max-w-7xl mx-auto space-y-6">
						<h2 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 tracking-[-0.02em]">
							Recipient Lists &amp; Documents{" "}
							<span className="text-base font-medium text-neutral-500 tabular-nums">
								({docs.length})
							</span>
						</h2>

						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
							{docs.map((item: any) => (
								<div
									key={item.id || item.title}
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
								</div>
							))}
						</div>
					</div>
				</section>
			)}
		</div>
	);
};

export default Scholarship;

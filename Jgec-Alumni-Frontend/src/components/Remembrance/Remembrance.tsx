"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
	FileText,
	Download,
	ExternalLink,
	Search,
	X,
	ChevronLeft,
	ChevronRight,
} from "lucide-react";
import { useGetAllRemembranceDocsQuery } from "@/store/feature/document-feature";
import Loading from "@/app/Loader";
import SectionHeader from "../section-header";

interface RemembranceDoc {
	id: number;
	title: string;
	link: string;
}

const Remembrance = () => {
	const [searchQuery, setSearchQuery] = useState("");
	const [page, setPage] = useState(1);
	const [selectedDoc, setSelectedDoc] = useState<RemembranceDoc | null>(null);
	const { data, isLoading } = useGetAllRemembranceDocsQuery({
		page,
		limit: 10,
		search: searchQuery,
	});

	const filteredDocs: RemembranceDoc[] = useMemo(() => data?.response || [], [data]);
	const totalPages = data?.totalPages || 1;
	const totalCount = data?.totalCount ?? filteredDocs.length;

	useEffect(() => {
		if (!selectedDoc && filteredDocs.length > 0) {
			setSelectedDoc(filteredDocs[0]);
		} else if (
			selectedDoc &&
			filteredDocs.length > 0 &&
			!filteredDocs.some((d) => d.id === selectedDoc.id)
		) {
			setSelectedDoc(filteredDocs[0]);
		}
	}, [filteredDocs, selectedDoc]);

	if (isLoading) return <Loading />;

	const handleDownload = async (url: string, filename: string) => {
		try {
			const response = await fetch(url);
			const blob = await response.blob();
			const link = document.createElement("a");
			link.href = URL.createObjectURL(blob);
			link.download = `${filename || "remembrance"}.pdf`;
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
			URL.revokeObjectURL(link.href);
		} catch (err) {
			console.error("Download failed:", err);
		}
	};

	return (
		<div className="min-h-screen bg-[#edf1f4] text-neutral-900 pb-20 selection:bg-primary/15 selection:text-neutral-900">
			<SectionHeader
				highlightTitle="In"
				normalTitle="Remembrance"
				description="Honoring the lives, contributions, and enduring legacy of our departed alumni, faculty, and mentors."
			/>

			<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-6">
				{/* Toolbar */}
				<div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#e5e2dc]">
					<h2 className="text-2xl font-bold tracking-[-0.02em] text-[#171e2b]">
						Tributes &amp; Publications{" "}
						<span className="text-base font-medium text-[#5c6473] tabular-nums">
							({totalCount})
						</span>
					</h2>

					<div className="w-full sm:w-80 relative">
						<Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6b7280] pointer-events-none" />
						<input
							type="text"
							value={searchQuery}
							onChange={(e) => {
								setSearchQuery(e.target.value);
								setPage(1);
							}}
							placeholder="Search tributes by name..."
							aria-label="Search remembrance tributes"
							className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-[#dedad2] text-[#171e2b] placeholder-[#6b7280] text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#516bb7] focus-visible:border-[#516bb7] transition-colors"
						/>
						{searchQuery && (
							<button
								type="button"
								onClick={() => {
									setSearchQuery("");
									setPage(1);
								}}
								aria-label="Clear search"
								className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6b7280] hover:text-[#171e2b] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#516bb7] rounded"
							>
								<X className="w-4 h-4" />
							</button>
						)}
					</div>
				</div>

				{filteredDocs.length === 0 ? (
					<div className="bg-white rounded-2xl border border-[#e5e2dc] p-14 text-center max-w-lg mx-auto">
						<div className="w-12 h-12 rounded-xl bg-[#f3f1ec] text-[#5c6473] flex items-center justify-center mx-auto mb-3">
							<FileText className="w-6 h-6" />
						</div>
						<h3 className="text-lg font-bold text-[#171e2b]">
							No Remembrance Documents Found
						</h3>
						<p className="text-sm text-[#5c6473] mt-1.5">
							{searchQuery
								? "No tributes match your search. Clear the filter to view all archived PDFs."
								: "Remembrance PDFs will appear here once published."}
						</p>
						{searchQuery && (
							<button
								type="button"
								onClick={() => {
									setSearchQuery("");
									setPage(1);
								}}
								className="mt-4 px-4 py-2 rounded-full bg-[#171e2b] text-white text-xs font-semibold hover:bg-[#263044] transition-colors"
							>
								Clear search
							</button>
						)}
					</div>
				) : (
					<div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
						{/* Tribute Index */}
						<aside className="lg:col-span-4 bg-white rounded-2xl border border-[#e5e2dc] overflow-hidden">
							<div className="px-4 py-3 border-b border-[#efece6] bg-[#faf9f6] flex items-center justify-between">
								<span className="text-xs font-semibold text-[#5c6473]">
									Select a tribute to read
								</span>
								<span className="text-xs text-[#6b7280] tabular-nums">
									{filteredDocs.length} shown
								</span>
							</div>

							<div className="p-2 space-y-1.5 max-h-[68vh] overflow-y-auto">
								{filteredDocs.map((doc) => {
									const isActive = selectedDoc?.id === doc.id;
									return (
										<button
											key={doc.id}
											type="button"
											onClick={() => setSelectedDoc(doc)}
											className={`w-full text-left px-3.5 py-3 rounded-xl border transition-colors flex items-start gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
												isActive
													? "bg-primary text-white border-primary"
													: "bg-white text-neutral-900 border-transparent hover:bg-neutral-50"
											}`}
										>
											<span
												className={`p-2 rounded-lg shrink-0 ${
													isActive
														? "bg-white/20 text-[#c4eb80]"
														: "bg-primary/10 text-primary"
												}`}
											>
												<FileText className="w-4 h-4" />
											</span>
											<div className="min-w-0 flex-1">
												<p className="font-semibold text-sm leading-snug line-clamp-2">
													{doc.title}
												</p>
												<span
													className={`text-xs mt-1 inline-block ${
														isActive ? "text-[#cbd5e1]" : "text-[#6b7280]"
													}`}
												>
													PDF Document
												</span>
											</div>
										</button>
									);
								})}
							</div>

							{totalPages > 1 && (
								<div className="px-4 py-3 border-t border-[#efece6] bg-[#faf9f6] flex items-center justify-between text-xs text-[#5c6473]">
									<span className="tabular-nums">
										Page <strong className="text-[#171e2b]">{page}</strong> of{" "}
										<strong className="text-[#171e2b]">{totalPages}</strong>
									</span>
									<div className="flex items-center gap-1.5">
										<button
											type="button"
											disabled={page <= 1}
											onClick={() => setPage(Math.max(1, page - 1))}
											className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#dedad2] bg-white text-[#171e2b] hover:bg-[#f3f1ec] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
										>
											<ChevronLeft className="w-3.5 h-3.5" />
											<span>Prev</span>
										</button>
										<button
											type="button"
											disabled={page >= totalPages}
											onClick={() => setPage(page + 1)}
											className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-[#dedad2] bg-white text-[#171e2b] hover:bg-[#f3f1ec] disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
										>
											<span>Next</span>
											<ChevronRight className="w-3.5 h-3.5" />
										</button>
									</div>
								</div>
							)}
						</aside>

						{/* Embedded PDF Reader */}
						<section className="lg:col-span-8 bg-white rounded-2xl border border-[#e5e2dc] overflow-hidden">
							{selectedDoc && (
								<>
									<div className="px-5 py-4 border-b border-[#efece6] bg-white flex flex-wrap items-center justify-between gap-3">
										<div className="min-w-0 flex items-center gap-2.5">
											<div className="p-2 rounded-lg bg-[#516bb7]/10 text-[#516bb7] shrink-0">
												<FileText className="w-4 h-4" />
											</div>
											<h3 className="font-bold text-[#171e2b] text-base truncate">
												{selectedDoc.title}
											</h3>
										</div>
										<div className="flex items-center gap-2">
											<a
												href={selectedDoc.link}
												target="_blank"
												rel="noopener noreferrer"
												className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#dedad2] bg-white hover:bg-[#f5f3ee] text-xs font-semibold text-[#171e2b] transition-colors"
											>
												<ExternalLink className="w-3.5 h-3.5" />
												<span>Open</span>
											</a>
											<button
												type="button"
												onClick={() =>
													handleDownload(selectedDoc.link, selectedDoc.title)
												}
												className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-primary hover:bg-primary/90 text-xs font-semibold text-white transition-colors"
											>
												<Download className="w-3.5 h-3.5 text-[#c4eb80]" />
												<span>Download PDF</span>
											</button>
										</div>
									</div>

									<div className="w-full h-[78vh] bg-[#f3f1ec]">
										<iframe
											key={selectedDoc.id}
											src={`${selectedDoc.link}#toolbar=1&navpanes=0`}
											title={selectedDoc.title}
											className="w-full h-full border-0"
										/>
									</div>
								</>
							)}
						</section>
					</div>
				)}
			</main>
		</div>
	);
};

export default Remembrance;

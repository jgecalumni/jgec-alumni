"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
	FileText,
	Download,
	ExternalLink,
	Search,
	HeartHandshake,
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

	// Auto-select the first available PDF so it is immediately visible on load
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
		<div className="min-h-screen bg-[#f8fafc] text-slate-800 pb-20">
			<SectionHeader
				highlightTitle="In"
				normalTitle="Remembrance"
				description="Honoring the lives, contributions, and enduring legacy of our departed alumni, faculty, and mentors."
			/>

			{/* Main Content: Search + Sidebar List + Visible Embedded PDF Viewer */}
			<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
				<div className="max-w-md relative">
					<Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
					<input
						type="text"
						value={searchQuery}
						onChange={(e) => {
							setSearchQuery(e.target.value);
							setPage(1);
						}}
						placeholder="Search remembrance tributes..."
						className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-800 placeholder-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary shadow-sm"
					/>
					{searchQuery && (
						<button
							type="button"
							onClick={() => {
								setSearchQuery("");
								setPage(1);
							}}
							aria-label="Clear search"
							className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
						>
							<X className="w-4 h-4" />
						</button>
					)}
				</div>
				{filteredDocs.length === 0 ? (
					<div className="bg-white rounded-3xl border border-slate-200 p-12 text-center shadow-sm max-w-lg mx-auto">
						<div className="w-14 h-14 rounded-2xl bg-slate-100 text-slate-400 flex items-center justify-center mx-auto mb-4">
							<FileText className="w-7 h-7" />
						</div>
						<h2 className="text-lg font-bold text-slate-900">
							No Remembrance Documents Found
						</h2>
						<p className="text-sm text-slate-500 mt-1">
							{searchQuery
								? "Try a different search term."
								: "Remembrance PDFs will appear here once published."}
						</p>
					</div>
				) : (
					<div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
						{/* Document Selector List */}
						<aside className="lg:col-span-4 space-y-3">
							<div className="flex items-center justify-between px-1">
								<h2 className="text-sm font-bold uppercase tracking-wider text-slate-500">
									Tributes ({totalCount})
								</h2>
							</div>
							<div className="space-y-2.5 max-h-[70vh] overflow-y-auto pr-1">
								{filteredDocs.map((doc) => {
									const isActive = selectedDoc?.id === doc.id;
									return (
										<button
											key={doc.id}
											type="button"
											onClick={() => setSelectedDoc(doc)}
											className={`w-full text-left p-4 rounded-2xl border transition-all flex items-start gap-3 ${
												isActive
													? "bg-slate-900 text-white border-slate-900 shadow-md"
													: "bg-white text-slate-800 border-slate-200 hover:border-slate-300 hover:shadow-sm"
											}`}
										>
											<div
												className={`p-2 rounded-xl shrink-0 ${
													isActive
														? "bg-[#c4eb80]/20 text-[#c4eb80]"
														: "bg-slate-100 text-slate-600"
												}`}
											>
												<FileText className="w-5 h-5" />
											</div>
											<div className="min-w-0 flex-1">
												<p className="font-semibold text-sm leading-snug line-clamp-2">
													{doc.title}
												</p>
												<span
													className={`text-xs mt-1 inline-block ${
														isActive ? "text-slate-300" : "text-slate-400"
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
								<div className="flex items-center justify-between pt-2 text-xs text-slate-500">
									<span>
										Page <strong>{page}</strong> of <strong>{totalPages}</strong>
									</span>
									<div className="flex items-center gap-1.5">
										<button
											type="button"
											disabled={page <= 1}
											onClick={() => setPage(Math.max(1, page - 1))}
											className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
										>
											<ChevronLeft className="w-3.5 h-3.5" />
											<span>Prev</span>
										</button>
										<button
											type="button"
											disabled={page >= totalPages}
											onClick={() => setPage(page + 1)}
											className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
										>
											<span>Next</span>
											<ChevronRight className="w-3.5 h-3.5" />
										</button>
									</div>
								</div>
							)}
						</aside>

						{/* Visible Embedded PDF Viewer */}
						<section className="lg:col-span-8 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
							{selectedDoc && (
								<>
									<div className="px-5 py-4 border-b border-slate-100 bg-slate-50/70 flex flex-wrap items-center justify-between gap-3">
										<div className="min-w-0">
											<h3 className="font-bold text-slate-900 text-base truncate">
												{selectedDoc.title}
											</h3>
										</div>
										<div className="flex items-center gap-2">
											<a
												href={selectedDoc.link}
												target="_blank"
												rel="noopener noreferrer"
												className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-xs font-semibold text-slate-700 transition-colors"
											>
												<ExternalLink className="w-3.5 h-3.5" />
												<span>Open</span>
											</a>
											<button
												type="button"
												onClick={() =>
													handleDownload(selectedDoc.link, selectedDoc.title)
												}
												className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-semibold text-white transition-colors"
											>
												<Download className="w-3.5 h-3.5 text-[#c4eb80]" />
												<span>Download PDF</span>
											</button>
										</div>
									</div>

									<div className="w-full h-[75vh] bg-slate-100">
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

"use client";

import React, { useState, useEffect, useCallback, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
	X,
	ChevronLeft,
	ChevronRight,
	Download,
	ArrowLeft,
	Images,
	Maximize2,
	Sparkles,
	Grid3X3,
	LayoutGrid,
	Share2,
	Check,
	Camera,
	SlidersHorizontal,
} from "lucide-react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { useGetCategoryByIdQuery } from "@/store/feature/gallery-feature";
import Loading from "@/app/Loader";
import toast from "react-hot-toast";

interface EventParams {
	params: Promise<{ id: string }>;
}

const Page = ({ params }: EventParams) => {
	const { id } = React.use(params);
	const { data, isLoading } = useGetCategoryByIdQuery(id);

	// Lightbox state
	const [selectedIndex, setSelectedIndex] = useState<number>(-1);
	const [gridLayout, setGridLayout] = useState<"masonry" | "grid">("grid");
	const [copied, setCopied] = useState(false);

	const images = useMemo(() => data?.data?.images || [], [data]);
	const albumName = data?.data?.name || "Album";

	// Handle Keyboard Navigation for Lightbox
	const handleKeyDown = useCallback(
		(e: KeyboardEvent) => {
			if (selectedIndex === -1) return;

			if (e.key === "Escape") setSelectedIndex(-1);
			if (e.key === "ArrowRight")
				setSelectedIndex((prev) => (prev + 1) % images.length);
			if (e.key === "ArrowLeft")
				setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
		},
		[selectedIndex, images.length]
	);

	useEffect(() => {
		window.addEventListener("keydown", handleKeyDown);
		if (selectedIndex !== -1) {
			document.body.style.overflow = "hidden";
		} else {
			document.body.style.overflow = "auto";
		}

		return () => {
			window.removeEventListener("keydown", handleKeyDown);
			document.body.style.overflow = "auto";
		};
	}, [handleKeyDown, selectedIndex]);

	if (isLoading) {
		return <Loading />;
	}

	const handleDownload = async (url: string, filename: string, e?: React.MouseEvent) => {
		if (e) e.stopPropagation();
		try {
			toast.loading("Starting download...", { id: "dl", duration: 1500 });
			const response = await fetch(url);
			const blob = await response.blob();
			const link = document.createElement("a");
			link.href = URL.createObjectURL(blob);
			link.download = filename || "jgec_memory.jpg";
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
			URL.revokeObjectURL(link.href);
			toast.success("Photo downloaded!", { id: "dl" });
		} catch (error) {
			toast.error("Download failed", { id: "dl" });
			console.error("Download failed:", error);
		}
	};

	const handleShare = () => {
		if (navigator.clipboard) {
			navigator.clipboard.writeText(window.location.href);
			setCopied(true);
			toast.success("Album link copied to clipboard!");
			setTimeout(() => setCopied(false), 2500);
		}
	};

	const nextImage = (e: React.MouseEvent) => {
		e.stopPropagation();
		setSelectedIndex((prev) => (prev + 1) % images.length);
	};

	const prevImage = (e: React.MouseEvent) => {
		e.stopPropagation();
		setSelectedIndex((prev) => (prev - 1 + images.length) % images.length);
	};

	// Animation Variants
	const containerVariants: Variants = {
		hidden: { opacity: 0 },
		show: {
			opacity: 1,
			transition: { staggerChildren: 0.05 },
		},
	};
	const itemVariants: Variants = {
		hidden: { opacity: 0, y: 15 },
		show: { opacity: 1, y: 0, transition: { duration: 0.35 } },
	};

	return (
		<div className="bg-[#f8fafc] min-h-screen pb-24 text-slate-800">
			{/* =========================================================================
			    1. HERO BANNER & BREADCRUMB (Kept exactly as previous screenshot)
			   ========================================================================= */}
			<section className="relative lg:mt-[5.5em] mt-[5em] bg-gradient-to-br from-slate-950 via-[#131c31] to-[#0f172a] text-white overflow-hidden py-12 lg:py-16 px-6 lg:px-12 border-b border-slate-800/80">
				{/* Ambient Glows */}
				<div className="absolute top-0 right-1/4 w-96 h-96 bg-[#516bb7]/15 rounded-full blur-3xl pointer-events-none" />
				<div className="absolute bottom-0 left-10 w-80 h-80 bg-[#c4eb80]/10 rounded-full blur-3xl pointer-events-none" />

				<div className="relative max-w-7xl mx-auto flex flex-col justify-between">
					{/* Breadcrumb */}
					<div className="mb-4">
						<Link
							href="/gallery"
							className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-xs font-semibold text-white transition-all hover:-translate-x-1 shadow-xs"
						>
							<ArrowLeft className="w-3.5 h-3.5 text-[#c4eb80]" />
							<span>Back to All Albums</span>
						</Link>
					</div>

					{/* Title Row */}
					<div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
						<div>
							<h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight drop-shadow-md">
								{albumName}
							</h1>
							<div className="flex items-center gap-2 mt-2.5 text-xs sm:text-sm text-slate-300 font-medium">
								<Sparkles className="w-4 h-4 text-[#c4eb80]" />
								<span>Archived Alumni Collection</span>
								<span className="text-slate-500">•</span>
								<span>JGEC Alma Mater</span>
							</div>
						</div>

						{/* Action Chips */}
						<div className="flex items-center gap-3">
							<button
								onClick={handleShare}
								className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 text-white text-xs font-semibold transition-all shadow-xs"
								title="Share Album Link"
							>
								{copied ? <Check className="w-4 h-4 text-[#c4eb80]" /> : <Share2 className="w-4 h-4" />}
								<span>{copied ? "Link Copied" : "Share"}</span>
							</button>

							<div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/15 text-white text-xs sm:text-sm font-semibold shadow-xs">
								<Images className="w-4 h-4 text-[#c4eb80]" />
								<span>
									{images.length} {images.length === 1 ? "Photo" : "Photos"}
								</span>
							</div>
						</div>
					</div>
				</div>
			</section>

			{/* =========================================================================
			    2. REDESIGNED ALBUM PHOTO GALLERY SECTION
			   ========================================================================= */}
			<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
				{/* Gallery View Controls Bar */}
				<div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-200">
					<div className="flex items-center gap-2 text-xs sm:text-sm text-slate-600 font-medium">
						<Camera className="w-4 h-4 text-primary" />
						<span>
							Showing <strong>{images.length}</strong> high-resolution photos
						</span>
					</div>

					{/* Layout Switcher */}
					<div className="flex items-center gap-2">
						<span className="text-xs text-slate-400 font-medium mr-1 hidden sm:inline">
							Layout:
						</span>
						<button
							onClick={() => setGridLayout("grid")}
							className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
								gridLayout === "grid"
									? "bg-slate-900 text-white shadow-xs"
									: "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
							}`}
							title="Uniform Grid"
						>
							<Grid3X3 className="w-3.5 h-3.5" />
							<span>Standard</span>
						</button>
						<button
							onClick={() => setGridLayout("masonry")}
							className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
								gridLayout === "masonry"
									? "bg-slate-900 text-white shadow-xs"
									: "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
							}`}
							title="Masonry Layout"
						>
							<LayoutGrid className="w-3.5 h-3.5" />
							<span>Masonry</span>
						</button>
					</div>
				</div>

				{/* Empty State */}
				{images.length === 0 ? (
					<div className="text-center py-24 flex flex-col justify-center items-center bg-white rounded-3xl border border-slate-200 p-8 shadow-xs">
						<div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 border border-blue-100">
							<Images className="w-8 h-8" />
						</div>
						<h3 className="text-xl font-bold text-slate-900 mb-1">No Photos in this Album</h3>
						<p className="text-sm text-slate-500 max-w-sm mb-6">
							Photos for this event haven&apos;t been published yet. Check back soon!
						</p>
						<Link
							href="/gallery"
							className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors shadow-sm"
						>
							Explore Other Albums
						</Link>
					</div>
				) : (
					/* Modern Redesigned Photo Showcase */
					<motion.div
						variants={containerVariants}
						initial="hidden"
						animate="show"
						key={gridLayout}
						className={
							gridLayout === "grid"
								? "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6"
								: "columns-1 sm:columns-2 md:columns-3 lg:columns-3 gap-6 space-y-6"
						}
					>
						{images.map((item: any, idx: number) => (
							<motion.div
								key={item.id}
								variants={itemVariants}
								onClick={() => setSelectedIndex(idx)}
								className={`group relative cursor-pointer overflow-hidden rounded-2xl bg-white border border-slate-200/90 shadow-sm hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-400 ${
									gridLayout === "masonry" ? "break-inside-avoid block" : "aspect-[4/3] flex flex-col"
								}`}
							>
								{/* Image with zoom effect */}
								<div className="relative w-full h-full overflow-hidden bg-slate-100">
									<img
										loading="lazy"
										src={item.image}
										alt={`${albumName} Photo ${idx + 1}`}
										className={`w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 block ${
											gridLayout === "grid" ? "h-full" : "h-auto"
										}`}
									/>
								</div>

								{/* Top Right Index Pill */}
								<div className="absolute top-3 right-3 z-10">
									<span className="text-[11px] font-bold text-white bg-slate-950/65 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/10 shadow-xs">
										#{idx + 1}
									</span>
								</div>

								{/* Modern Glassmorphic Hover Overlay */}
								<div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 z-20">
									<div className="flex items-center justify-between text-white">
										<div className="flex items-center gap-1.5 text-xs font-semibold text-white drop-shadow-sm">
											<Maximize2 className="w-3.5 h-3.5 text-[#c4eb80]" />
											<span>Click to Expand</span>
										</div>

										<div className="flex items-center gap-2">
											<button
												onClick={(e) =>
													handleDownload(
														item.image,
														`jgec_${albumName.replace(/\s+/g, "_").toLowerCase()}_${idx + 1}.jpg`,
														e
													)
												}
												className="p-2 rounded-xl bg-white/20 hover:bg-[#c4eb80] hover:text-slate-950 text-white backdrop-blur-md transition-all shadow-md"
												title="Download Photo"
											>
												<Download className="w-4 h-4" />
											</button>
										</div>
									</div>
								</div>
							</motion.div>
						))}
					</motion.div>
				)}
			</main>

			{/* =========================================================================
			    3. ENHANCED HIGH-RES LIGHTBOX WITH FILMSTRIP
			   ========================================================================= */}
			<AnimatePresence>
				{selectedIndex !== -1 && (
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						exit={{ opacity: 0 }}
						transition={{ duration: 0.2 }}
						className="fixed inset-0 z-[9999] bg-slate-950/95 backdrop-blur-xl flex flex-col justify-between"
						onClick={() => setSelectedIndex(-1)}
					>
						{/* Top Header Bar */}
						<div
							className="p-4 sm:p-6 flex justify-between items-center z-[10000] bg-gradient-to-b from-slate-950 to-transparent"
							onClick={(e) => e.stopPropagation()}
						>
							<div className="flex items-center gap-3">
								<span className="font-bold text-white text-sm sm:text-base hidden sm:inline">
									{albumName}
								</span>
								<div className="font-semibold text-white/90 bg-white/10 border border-white/15 px-3.5 py-1.5 rounded-full text-xs tracking-wider shadow-lg backdrop-blur-md">
									Photo <strong className="text-[#c4eb80]">{selectedIndex + 1}</strong> of {images.length}
								</div>
							</div>

							<div className="flex items-center gap-2.5">
								<button
									onClick={(e) => {
										e.stopPropagation();
										handleDownload(
											images[selectedIndex].image,
											`jgec_${albumName.replace(/\s+/g, "_").toLowerCase()}_${selectedIndex + 1}.jpg`
										);
									}}
									className="text-white p-2.5 rounded-full bg-white/10 hover:bg-[#c4eb80] hover:text-slate-950 border border-white/15 shadow-lg backdrop-blur-md transition-all hover:scale-105"
									title="Download High-Res Photo"
								>
									<Download className="w-5 h-5" />
								</button>
								<button
									onClick={(e) => {
										e.stopPropagation();
										setSelectedIndex(-1);
									}}
									className="text-white p-2.5 rounded-full bg-white/10 hover:bg-rose-600 border border-white/15 shadow-lg backdrop-blur-md transition-all hover:scale-105"
									title="Close (Esc)"
								>
									<X className="w-5 h-5" />
								</button>
							</div>
						</div>

						{/* Center Image Container */}
						<div
							className="relative flex-1 flex items-center justify-center p-4 sm:p-8 overflow-hidden"
							onClick={(e) => e.stopPropagation()}
						>
							<AnimatePresence mode="wait">
								<motion.div
									key={selectedIndex}
									initial={{ opacity: 0, scale: 0.96 }}
									animate={{ opacity: 1, scale: 1 }}
									exit={{ opacity: 0, scale: 0.96 }}
									transition={{ duration: 0.2 }}
									className="relative max-w-full max-h-full flex items-center justify-center"
								>
									<img
										src={images[selectedIndex].image}
										alt={`Memory ${selectedIndex + 1}`}
										className="max-w-full max-h-[70vh] sm:max-h-[76vh] object-contain rounded-2xl shadow-2xl ring-1 ring-white/15"
									/>
								</motion.div>
							</AnimatePresence>

							{/* Navigation Controls: Previous / Next */}
							{images.length > 1 && (
								<>
									<button
										onClick={prevImage}
										className="absolute left-3 sm:left-6 p-3 sm:p-4 rounded-full bg-black/50 hover:bg-[#c4eb80] text-white hover:text-slate-950 border border-white/15 backdrop-blur-md transition-all hover:scale-110 z-[10000] shadow-xl"
										title="Previous Photo (Left Arrow)"
									>
										<ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7" />
									</button>
									<button
										onClick={nextImage}
										className="absolute right-3 sm:right-6 p-3 sm:p-4 rounded-full bg-black/50 hover:bg-[#c4eb80] text-white hover:text-slate-950 border border-white/15 backdrop-blur-md transition-all hover:scale-110 z-[10000] shadow-xl"
										title="Next Photo (Right Arrow)"
									>
										<ChevronRight className="w-6 h-6 sm:w-7 sm:h-7" />
									</button>
								</>
							)}
						</div>

						{/* Bottom Filmstrip Thumbnails */}
						<div
							className="p-4 bg-slate-950/80 backdrop-blur-md border-t border-white/10 z-[10000] flex flex-col items-center gap-2"
							onClick={(e) => e.stopPropagation()}
						>
							{images.length > 1 && (
								<div className="flex items-center gap-2 max-w-full overflow-x-auto no-scrollbar py-1 px-4">
									{images.map((img: any, i: number) => (
										<button
											key={img.id || i}
											onClick={() => setSelectedIndex(i)}
											className={`relative w-14 h-11 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${
												selectedIndex === i
													? "border-[#c4eb80] scale-105 shadow-md"
													: "border-transparent opacity-50 hover:opacity-100"
											}`}
										>
											<img
												src={img.image}
												alt={`Thumb ${i + 1}`}
												className="w-full h-full object-cover"
											/>
										</button>
									))}
								</div>
							)}

							<div className="text-[11px] text-white/50 tracking-wide">
								Use Left / Right arrow keys to navigate • Esc to exit
							</div>
						</div>
					</motion.div>
				)}
			</AnimatePresence>
		</div>
	);
};

export default Page;

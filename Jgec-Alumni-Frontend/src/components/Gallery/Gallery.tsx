"use client";

import React, { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
	Search,
	Sparkles,
	Images,
	ArrowRight,
	Camera,
	Layers,
	X,
	FolderHeart,
	Eye,
} from "lucide-react";
import { useGetCategoryQuery } from "@/store/feature/gallery-feature";
import { motion, AnimatePresence } from "framer-motion";

const Gallery = () => {
	const [searchQuery, setSearchQuery] = useState("");
	const [activeFilter, setActiveFilter] = useState<"all" | "rich">("all");

	const { data, isLoading, isError } = useGetCategoryQuery({
		limit: 1000,
	});

	const categories = useMemo(() => data?.data || [], [data]);

	// Filter and sort albums
	const filteredCategories = useMemo(() => {
		let list = categories.filter((item: any) =>
			item.name.toLowerCase().includes(searchQuery.toLowerCase().trim())
		);

		if (activeFilter === "rich") {
			list = [...list].sort(
				(a: any, b: any) => (b.images?.length || 0) - (a.images?.length || 0)
			);
		}

		return list;
	}, [categories, searchQuery, activeFilter]);

	// Global count of all photos across all albums
	const totalPhotosCount = useMemo(
		() =>
			categories.reduce(
				(acc: number, item: any) => acc + (item.images?.length || 0),
				0
			),
		[categories]
	);

	return (
		<div className="min-h-screen bg-[#f8fafc] text-slate-800">
			{/* =========================================================================
			    1. HERO BANNER & SEARCH SECTION
			   ========================================================================= */}
			<section className="relative lg:mt-[5.5em] mt-[5em] bg-gradient-to-br from-slate-950 via-[#131c31] to-[#0f172a] text-white overflow-hidden py-16 lg:py-24 px-6 lg:px-12">
				{/* Ambient Glows */}
				<div className="absolute top-0 right-1/4 w-96 h-96 bg-[#516bb7]/20 rounded-full blur-3xl pointer-events-none" />
				<div className="absolute bottom-0 left-10 w-80 h-80 bg-[#c4eb80]/10 rounded-full blur-3xl pointer-events-none" />

				<div className="relative max-w-6xl mx-auto flex flex-col items-center text-center">
					{/* Campus Badge */}
					<motion.div
						initial={{ opacity: 0, y: -10 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.5 }}
						className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs font-semibold text-blue-200 mb-6 shadow-sm"
					>

						<span>Jalpaiguri Government Engineering College • Memory Archives</span>
					</motion.div>

					{/* Title */}
					<motion.h1
						initial={{ opacity: 0, y: 15 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.1 }}
						className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-5 leading-tight"
					>
						Campus <span className="text-[#c4eb80]">Photo Gallery</span> &amp; Memories
					</motion.h1>

					{/* Subtitle */}
					<motion.p
						initial={{ opacity: 0, y: 15 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.2 }}
						className="text-base sm:text-lg text-slate-300 max-w-2xl font-normal leading-relaxed mb-8"
					>
						Reliving celebrations, golden jubilee reunions, convocations, and cherished
						moments across decades of our beloved JGEC alma mater.
					</motion.p>

					{/* Search & Quick Stats Bar */}
					<motion.div
						initial={{ opacity: 0, y: 20 }}
						animate={{ opacity: 1, y: 0 }}
						transition={{ duration: 0.6, delay: 0.3 }}
						className="w-full max-w-xl"
					>
						<div className="relative flex items-center">
							<Search className="absolute left-4.5 w-5 h-5 text-slate-400 pointer-events-none" />
							<input
								type="text"
								value={searchQuery}
								onChange={(e) => setSearchQuery(e.target.value)}
								placeholder="Search albums by name, year, or event..."
								className="w-full pl-12 pr-11 py-3.5 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#c4eb80] focus:border-transparent transition-all shadow-lg text-sm sm:text-base"
							/>
							{searchQuery && (
								<button
									onClick={() => setSearchQuery("")}
									title="Clear search"
									className="absolute right-4 text-slate-400 hover:text-white transition-colors"
								>
									<X className="w-5 h-5" />
								</button>
							)}
						</div>
					</motion.div>

					{/* Stats Strip */}
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.6, delay: 0.4 }}
						className="flex items-center gap-6 sm:gap-10 mt-8 text-xs sm:text-sm text-slate-300 font-medium"
					>
						<div className="flex items-center gap-2">
							<Layers className="w-4 h-4 text-[#c4eb80]" />
							<span>
								<strong className="text-white font-bold">{categories.length}</strong> Albums
							</span>
						</div>
						<div className="h-4 w-px bg-white/20" />
						<div className="flex items-center gap-2">
							<Camera className="w-4 h-4 text-[#c4eb80]" />
							<span>
								<strong className="text-white font-bold">{totalPhotosCount}</strong> Photos Preserved
							</span>
						</div>
					</motion.div>
				</div>
			</section>

			{/* =========================================================================
			    2. ALBUMS SHOWCASE GRID
			   ========================================================================= */}
			<main className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
				{/* Filter & View Switcher */}
				<div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b border-slate-200">
					<div>
						<h2 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
							{searchQuery ? `Search Results for "${searchQuery}"` : "Explore Collections"}
						</h2>
						<p className="text-xs sm:text-sm text-slate-500 mt-0.5">
							Click on any album to view full-resolution photo memories and download options.
						</p>
					</div>

					{/* Filter Chips */}
					<div className="flex items-center gap-2">
						<button
							onClick={() => setActiveFilter("all")}
							className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${activeFilter === "all"
									? "bg-slate-900 text-white shadow-sm"
									: "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
								}`}
						>
							All Collections
						</button>
						<button
							onClick={() => setActiveFilter("rich")}
							className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all ${activeFilter === "rich"
									? "bg-slate-900 text-white shadow-sm"
									: "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
								}`}
						>
							Most Photos First
						</button>
					</div>
				</div>

				{/* Loading State Skeleton */}
				{isLoading ? (
					<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">
						{[...Array(8)].map((_, i) => (
							<div
								key={i}
								className="h-[360px] rounded-3xl bg-slate-200 animate-pulse overflow-hidden flex flex-col justify-end p-6 border-4 border-white shadow-sm"
							>
								<div className="h-6 w-3/4 bg-slate-300 rounded-md mb-2" />
								<div className="h-4 w-1/3 bg-slate-300 rounded-md" />
							</div>
						))}
					</div>
				) : filteredCategories.length === 0 ? (
					/* Empty State */
					<div className="py-20 text-center flex flex-col items-center justify-center">
						<div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 border border-blue-100 shadow-sm">
							<FolderHeart className="w-8 h-8" />
						</div>
						<h3 className="text-xl font-bold text-slate-900 mb-1">
							{searchQuery ? "No matching albums found" : "No Albums Available"}
						</h3>
						<p className="text-sm text-slate-500 max-w-md mb-6">
							{searchQuery
								? "We couldn't find any albums matching your search terms. Try using different keywords."
								: "Photo collections are currently being curated. Check back soon for event memories!"}
						</p>
						{searchQuery && (
							<button
								onClick={() => setSearchQuery("")}
								className="px-5 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors shadow-sm"
							>
								Clear Search Filter
							</button>
						)}
					</div>
				) : (
					/* Album Cards Grid */
					<motion.div
						initial={{ opacity: 0 }}
						animate={{ opacity: 1 }}
						transition={{ duration: 0.5 }}
						className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7"
					>
						{filteredCategories.map((item: any, index: number) => {
							const photos: any[] = item.images || [];
							const photoCount = photos.length;
							const coverPhoto = photos[0]?.image || "/assets/placeholder.jpg";

							return (
								<motion.div
									key={item.id}
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.4, delay: index * 0.05 }}
								>
									<Link
										href={`/gallery/${item.id}`}
										className="group relative flex flex-col justify-end h-[360px] lg:h-[390px] rounded-[1.75rem] overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-500 border-4 border-white bg-slate-900 block"
									>
										{/* Album Cover Media */}
										{photoCount >= 3 ? (
											// Mosaic Cover for rich albums (1 main + 2 stacked side thumbs)
											<div className="absolute inset-0 grid grid-cols-3 gap-0.5 bg-slate-900">
												<div className="relative col-span-2 h-full overflow-hidden">
													<Image
														src={photos[0].image}
														alt={item.name}
														fill
														sizes="(max-width: 768px) 100vw, 33vw"
														className="object-cover transition-transform duration-700 group-hover:scale-105"
													/>
												</div>
												<div className="grid grid-rows-2 gap-0.5 h-full">
													<div className="relative h-full overflow-hidden">
														<Image
															src={photos[1].image}
															alt={`${item.name} 2`}
															fill
															sizes="15vw"
															className="object-cover transition-transform duration-700 group-hover:scale-110"
														/>
													</div>
													<div className="relative h-full overflow-hidden">
														<Image
															src={photos[2].image}
															alt={`${item.name} 3`}
															fill
															sizes="15vw"
															className="object-cover transition-transform duration-700 group-hover:scale-110"
														/>
													</div>
												</div>
											</div>
										) : (
											// Single Cover Image with smooth zoom
											<Image
												src={coverPhoto}
												alt={item.name}
												fill
												sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
												className="object-cover transition-transform duration-700 group-hover:scale-105"
											/>
										)}

										{/* Top Photo Count Badge */}
										<div className="absolute top-4 right-4 z-20">
											<div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-semibold shadow-md border border-white/10">
												<Images className="w-3.5 h-3.5 text-[#c4eb80]" />
												<span>
													{photoCount} {photoCount === 1 ? "Photo" : "Photos"}
												</span>
											</div>
										</div>

										{/* Dark Gradient Overlay for readable typography */}
										<div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent opacity-90 group-hover:opacity-95 transition-opacity duration-300 z-10" />

										{/* Card Content Footer */}
										<div className="relative z-20 p-6 flex flex-col justify-end gap-2.5">
											<span className="text-[11px] font-bold uppercase tracking-widest text-[#c4eb80]">
												Album Collection
											</span>

											<h3 className="text-white text-xl lg:text-2xl font-bold leading-tight line-clamp-2 group-hover:text-[#c4eb80] transition-colors duration-300">
												{item.name}
											</h3>

											<div className="pt-2 flex items-center justify-between text-xs text-slate-300 font-medium">
												<span className="inline-flex items-center gap-1.5 text-white/90 group-hover:text-white font-semibold">
													<span>Explore Album</span>
													<ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform duration-300 text-[#c4eb80]" />
												</span>
												<div className="w-8 h-8 rounded-full bg-white/15 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#c4eb80] group-hover:text-slate-950 transition-colors duration-300">
													<Eye className="w-4 h-4" />
												</div>
											</div>
										</div>
									</Link>
								</motion.div>
							);
						})}
					</motion.div>
				)}
			</main>
		</div>
	);
};

export default Gallery;

"use client";

import React, { useEffect, useState, useMemo } from "react";
import {
	ArrowLeft,
	ArrowRight,
	Loader2,
	Plus,
	UploadCloud,
	Folder,
	Images,
	Edit2,
	Search,
	Trash2,
	Image as ImageIcon,
	X,
	Layers,
	FolderOpen,
} from "lucide-react";

import {
	ModalGalleryCategory,
	ModalGalleryImageUpload,
	ModalGalleryImageView,
} from "../Modals/ModalGallery";
import {
	useDeleteCategoryMutation,
	useGetCategoryQuery,
} from "@/store/feature/gallery-feature";
import toast from "react-hot-toast";
import Loading from "@/app/loading";
import Image from "next/image";

const Gallery = () => {
	const [loadingId, setLoadingId] = useState<string | null>(null);
	const [openModal, setOpenModal] = useState(false);
	const [openImage, setOpenImage] = useState(false);
	const [categoryID, setCategoryID] = useState("");
	const [viewImages, setViewImages] = useState<any>(null);
	const [searchQuery, setSearchQuery] = useState<string>("");
	const [searchInput, setSearchInput] = useState<string>("");
	const [page, setPage] = useState<number>(1);
	const [totalPages, setTotalPages] = useState<number>(1);
	const [editCategory, setEditCategory] = useState<any>(null);

	const { data, isLoading, isError, error, refetch } = useGetCategoryQuery({
		page: page,
		search: searchQuery,
	});

	const [deleteCategory, { isError: isDeleteError, error: deleteError }] =
		useDeleteCategoryMutation();

	useEffect(() => {
		if (isError) {
			toast.error((error as any)?.data?.message || "Failed to fetch categories");
		}
		if (data) {
			setTotalPages(data.totalPages || 1);
		}
		if (isDeleteError) {
			toast.error((deleteError as any)?.data?.message || "Failed to delete category");
		}
	}, [isError, error, data, isDeleteError, deleteError]);

	useEffect(() => {
		const timer = setTimeout(() => {
			setSearchQuery(searchInput);
			setPage(1);
		}, 450);
		return () => clearTimeout(timer);
	}, [searchInput]);

	const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		setSearchInput(e.target.value);
	};

	const clearSearch = () => {
		setSearchInput("");
		setSearchQuery("");
		setPage(1);
	};

	const handleDelete = async (id: string, name: string) => {
		if (
			!window.confirm(
				`Are you sure you want to delete album "${name}" and all its photos? This action cannot be undone.`
			)
		) {
			return;
		}
		setLoadingId(id);
		try {
			const res = await deleteCategory(id).unwrap();
			if (res?.success) {
				toast.success("Album deleted successfully");
				refetch();
			}
		} catch (err: any) {
			toast.error(err?.data?.message || "Failed to delete album");
		} finally {
			setLoadingId(null);
		}
	};

	if (isLoading) return <Loading />;

	const categories = data?.data || [];
	const totalAlbums = data?.totalCount || categories.length;

	// Calculate total photos across fetched albums
	const totalPhotosCount = categories.reduce(
		(sum: number, c: any) => sum + (c.images?.length || 0),
		0
	);

	return (
		<div className="w-full space-y-6">
			{/* Command Header */}
			<div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
				<div className="flex items-center gap-3">
					<div className="h-11 w-11 rounded-2xl bg-primary/10 text-primary flex items-center justify-center font-bold shadow-xs">
						<ImageIcon className="h-6 w-6" />
					</div>
					<div>
						<h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
							Photo Gallery Manager
						</h1>
						<p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
							Curate alumni gatherings, jubilee celebrations, reunions, and campus moments.
						</p>
					</div>
				</div>

				<button
					type="button"
					onClick={() => {
						setEditCategory(null);
						setOpenModal(true);
					}}
					className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary/95 rounded-xl shadow-sm hover:shadow-md transition-all active:scale-95"
				>
					<Plus className="h-4 w-4" />
					<span>Create New Album</span>
				</button>
			</div>

			{/* KPI Stats Bar */}
			<div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
				<div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-xl p-4 flex items-center gap-3.5 shadow-xs">
					<div className="h-10 w-10 rounded-xl bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center font-semibold">
						<Folder className="h-5 w-5" />
					</div>
					<div>
						<p className="text-xs font-medium text-slate-500 dark:text-slate-400">Total Albums</p>
						<p className="text-lg font-bold text-slate-900 dark:text-slate-100">{totalAlbums}</p>
					</div>
				</div>

				<div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-xl p-4 flex items-center gap-3.5 shadow-xs">
					<div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-semibold">
						<Images className="h-5 w-5" />
					</div>
					<div>
						<p className="text-xs font-medium text-slate-500 dark:text-slate-400">Loaded Photos</p>
						<p className="text-lg font-bold text-slate-900 dark:text-slate-100">{totalPhotosCount}</p>
					</div>
				</div>

				<div className="col-span-2 sm:col-span-1 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-xl p-4 flex items-center gap-3.5 shadow-xs">
					<div className="h-10 w-10 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400 flex items-center justify-center font-semibold">
						<Layers className="h-5 w-5" />
					</div>
					<div>
						<p className="text-xs font-medium text-slate-500 dark:text-slate-400">Active Page</p>
						<p className="text-lg font-bold text-slate-900 dark:text-slate-100">
							{page} / {totalPages}
						</p>
					</div>
				</div>
			</div>

			{/* Main Album Card Container */}
			<div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl shadow-xs overflow-hidden">
				{/* Toolbar */}
				<div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-50/50 dark:bg-slate-900/50">
					<div className="relative flex-1 max-w-md">
						<Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
						<input
							type="text"
							value={searchInput}
							onChange={handleSearchChange}
							placeholder="Search albums by name..."
							className="w-full pl-9 pr-9 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-900 dark:text-slate-100 placeholder:text-slate-400 shadow-xs"
						/>
						{searchInput && (
							<button
								type="button"
								onClick={clearSearch}
								title="Clear search"
								className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
							>
								<X className="h-4 w-4" />
							</button>
						)}
					</div>

					<div className="flex items-center gap-2 text-xs text-slate-500">
						<span>Showing {categories.length} albums</span>
					</div>
				</div>

				{/* Album Grid */}
				<div className="p-4 sm:p-6">
					{categories.length > 0 ? (
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
							{categories.map((item: any) => {
								const photos: any[] = item.images || [];
								const photoCount = photos.length;
								const isDeleting = loadingId === item.id;

								return (
									<div
										key={item.id}
										onClick={() => setViewImages(item)}
										className="group border border-slate-200/90 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900 hover:border-primary/40 hover:shadow-lg transition-all duration-300 cursor-pointer flex flex-col overflow-hidden"
									>
										{/* Visual Album Cover Preview */}
										<div className="relative aspect-[16/10] bg-slate-100 dark:bg-slate-800 overflow-hidden">
											{photoCount >= 4 ? (
												// 2x2 collage of first 4 photos
												<div className="grid grid-cols-2 grid-rows-2 w-full h-full gap-0.5 p-0.5 bg-slate-200 dark:bg-slate-800">
													{photos.slice(0, 4).map((img, i) => (
														<div key={img.id || i} className="relative w-full h-full overflow-hidden">
															<Image
																src={img.image}
																alt={`${item.name} thumb ${i + 1}`}
																fill
																sizes="20vw"
																className="object-cover group-hover:scale-105 transition-transform duration-500"
															/>
														</div>
													))}
												</div>
											) : photoCount > 0 ? (
												// Single cover photo with zoom effect
												<Image
													src={photos[0].image}
													alt={item.name}
													fill
													sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
													className="object-cover group-hover:scale-105 transition-transform duration-500"
												/>
											) : (
												// Empty album placeholder
												<div className="flex flex-col items-center justify-center h-full text-slate-400 p-4 text-center">
													<div className="h-10 w-10 rounded-full bg-slate-200/60 dark:bg-slate-700/60 flex items-center justify-center mb-1 text-slate-400 group-hover:text-primary transition-colors">
														<ImageIcon className="h-5 w-5" />
													</div>
													<span className="text-[11px] font-medium text-slate-500">No photos yet</span>
												</div>
											)}

											{/* Photo Count Badge Overlay */}
											<div className="absolute top-2.5 right-2.5 z-10">
												<span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-black/60 text-white backdrop-blur-xs shadow-xs">
													<Images className="h-3 w-3" />
													<span>
														{photoCount} {photoCount === 1 ? "Photo" : "Photos"}
													</span>
												</span>
											</div>

											{/* Hover Quick Action Badge */}
											<div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
												<span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/95 text-slate-900 text-xs font-semibold shadow-md">
													<FolderOpen className="h-3.5 w-3.5 text-primary" />
													<span>View Album</span>
												</span>
											</div>
										</div>

										{/* Card Body */}
										<div className="p-4 flex-1 flex flex-col justify-between">
											<div>
												<h3
													className="font-bold text-slate-900 dark:text-slate-100 text-base truncate group-hover:text-primary transition-colors"
													title={item.name}
												>
													{item.name}
												</h3>
												<p className="text-xs text-slate-400 mt-0.5">Alumni Memory Archive</p>
											</div>

											{/* Action Bar */}
											<div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
												<button
													type="button"
													title="Upload photos to this album"
													onClick={(e) => {
														e.stopPropagation();
														setCategoryID(item.id);
														setOpenImage(true);
													}}
													className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 transition-colors"
												>
													<UploadCloud className="h-3.5 w-3.5" />
													<span>Add Photos</span>
												</button>

												<div className="flex items-center gap-1">
													<button
														type="button"
														title="Rename Album"
														onClick={(e) => {
															e.stopPropagation();
															setEditCategory(item);
														}}
														className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
													>
														<Edit2 className="h-3.5 w-3.5" />
													</button>
													<button
														type="button"
														title="Delete Album"
														disabled={isDeleting}
														onClick={(e) => {
															e.stopPropagation();
															handleDelete(item.id, item.name);
														}}
														className="p-1.5 rounded-lg text-rose-500 hover:text-rose-700 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition-colors disabled:opacity-50"
													>
														{isDeleting ? (
															<Loader2 className="h-3.5 w-3.5 animate-spin" />
														) : (
															<Trash2 className="h-3.5 w-3.5" />
														)}
													</button>
												</div>
											</div>
										</div>
									</div>
								);
							})}
						</div>
					) : (
						<div className="py-16 text-center text-slate-500">
							<div className="flex flex-col items-center justify-center max-w-sm mx-auto">
								<div className="h-14 w-14 rounded-2xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 mb-3 border border-slate-200 dark:border-slate-700">
									<Folder className="h-7 w-7" />
								</div>
								<p className="font-bold text-slate-900 dark:text-slate-100 text-base">
									{searchQuery ? "No albums match your search" : "No albums created yet"}
								</p>
								<p className="text-xs text-slate-500 mt-1 max-w-xs">
									{searchQuery
										? `Try searching with a different keyword or clear the search filter.`
										: "Create an album collection to preserve reunion photos, convocation moments, and campus memories."}
								</p>
								<button
									type="button"
									onClick={() => (searchQuery ? clearSearch() : setOpenModal(true))}
									className="mt-4 px-4 py-2 text-xs font-semibold text-primary bg-primary/10 hover:bg-primary/20 rounded-xl transition-colors"
								>
									{searchQuery ? "Clear Search" : "Create First Album"}
								</button>
							</div>
						</div>
					)}
				</div>

				{/* Pagination */}
				<div className="p-4 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 bg-slate-50/50 dark:bg-slate-900/50">
					<span>
						Page <strong className="text-slate-900 dark:text-slate-100">{page}</strong> of{" "}
						<strong className="text-slate-900 dark:text-slate-100">{totalPages}</strong>
					</span>
					<div className="flex items-center gap-2">
						<button
							disabled={page <= 1}
							onClick={() => setPage(Math.max(1, page - 1))}
							className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
						>
							<ArrowLeft className="h-3.5 w-3.5" />
							<span>Prev</span>
						</button>
						<button
							disabled={page >= totalPages}
							onClick={() => setPage(page + 1)}
							className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
						>
							<span>Next</span>
							<ArrowRight className="h-3.5 w-3.5" />
						</button>
					</div>
				</div>
			</div>

			{/* Dialogs */}
			{(openModal || editCategory) && (
				<ModalGalleryCategory
					open={openModal || !!editCategory}
					closed={() => {
						setOpenModal(false);
						setEditCategory(null);
						refetch();
					}}
					details={editCategory}
				/>
			)}
			{openImage && (
				<ModalGalleryImageUpload
					open={openImage}
					closed={() => {
						setOpenImage(false);
						refetch();
					}}
					details={categoryID}
				/>
			)}
			{viewImages && (
				<ModalGalleryImageView
					open={!!viewImages}
					closed={() => {
						setViewImages(null);
						refetch();
					}}
					details={viewImages}
					onUploadMore={(id) => {
						setCategoryID(id);
						setOpenImage(true);
					}}
				/>
			)}
		</div>
	);
};

export default Gallery;

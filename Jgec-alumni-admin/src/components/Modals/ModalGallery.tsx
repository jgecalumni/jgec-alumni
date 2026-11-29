import React, { memo, useEffect, useState, useCallback } from "react";
import {
	Dialog,
	DialogContent,
	DialogHeader,
	DialogTitle,
} from "../ui/dialog";
import { ErrorMessage, Form, Formik } from "formik";
import { Label } from "../ui/label";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import {
	Loader2,
	Trash2,
	UploadCloud,
	FolderOpen,
	SearchX,
	Plus,
	Eye,
	X,
	ChevronLeft,
	ChevronRight,
	Image as ImageIcon,
	FolderPlus,
	Edit3,
} from "lucide-react";
import {
	useCreateCategoryMutation,
	useDeleteImageMutation,
	useGetImageByIdQuery,
	useUpdateCategoryMutation,
	useUploadImageMutation,
} from "@/store/feature/gallery-feature";
import toast from "react-hot-toast";
import * as Yup from "yup";
import Image from "next/image";

interface IProps {
	open: boolean;
	closed: () => void;
	details?: any | null;
	onUploadMore?: (categoryId: string) => void;
}

const validateSchema = Yup.object().shape({
	name: Yup.string()
		.trim()
		.min(2, "Album title must be at least 2 characters")
		.max(80, "Album title cannot exceed 80 characters")
		.required("Album title is required"),
});

/* =========================================================================
   1. CREATE / EDIT ALBUM CATEGORY MODAL
   ========================================================================= */
export const ModalGalleryCategory: React.FC<IProps> = memo(
	({ open, closed, details }) => {
		const [createCategory, { isLoading: isCreating }] =
			useCreateCategoryMutation();
		const [updateCategory, { isLoading: isUpdating }] =
			useUpdateCategoryMutation();

		const handleSubmit = async (values: { name: string }) => {
			try {
				if (details?.id) {
					const res = await updateCategory({
						id: details.id,
						values: { name: values.name.trim() },
					}).unwrap();
					if (res?.success) {
						toast.success(res.message || "Album updated successfully");
						closed();
					}
				} else {
					const res = await createCategory({
						name: values.name.trim(),
					}).unwrap();
					if (res?.success) {
						toast.success(res.message || "Album created successfully");
						closed();
					}
				}
			} catch (err: any) {
				toast.error(err?.data?.message || err?.data?.error || "Action failed");
			}
		};

		return (
			<Dialog open={open} onOpenChange={closed}>
				<DialogContent className="sm:max-w-md p-0 overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl rounded-2xl bg-white dark:bg-slate-900">
					<DialogHeader className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60">
						<DialogTitle className="text-xl font-bold flex items-center gap-3 text-slate-900 dark:text-slate-100">
							<div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
								{details ? <Edit3 className="h-5 w-5" /> : <FolderPlus className="h-5 w-5" />}
							</div>
							<div>
								<span className="block">{details ? "Rename Album" : "Create New Album"}</span>
								<p className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-0.5">
									{details
										? "Update the display title of this photo collection."
										: "Organize campus events, reunions, and celebrations into albums."}
								</p>
							</div>
						</DialogTitle>
					</DialogHeader>

					<div className="px-6 py-5">
						<Formik
							enableReinitialize
							initialValues={{
								name: details?.name || "",
							}}
							validationSchema={validateSchema}
							onSubmit={handleSubmit}
						>
							{({ handleChange, values }) => (
								<Form className="space-y-5">
									<div className="space-y-1.5">
										<Label
											htmlFor="name"
											className="text-xs font-semibold uppercase tracking-wider text-slate-700 dark:text-slate-300"
										>
											Album Name
										</Label>
										<Input
											id="name"
											name="name"
											autoFocus
											placeholder="e.g. Diamond Jubilee Reunion 2024"
											className="h-11 rounded-xl border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-slate-100 focus:ring-2 focus:ring-primary/20 focus:border-primary text-sm shadow-sm"
											onChange={handleChange}
											value={values.name}
										/>
										<ErrorMessage
											name="name"
											component="div"
											className="text-rose-500 text-xs font-medium pl-1 pt-0.5"
										/>
									</div>

									<div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
										<Button
											type="button"
											variant="outline"
											onClick={closed}
											className="rounded-xl px-4 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
										>
											Cancel
										</Button>
										<Button
											type="submit"
											disabled={isCreating || isUpdating}
											className="rounded-xl px-5 text-xs font-semibold bg-primary hover:bg-primary/95 text-white shadow-sm flex items-center gap-2"
										>
											{isCreating || isUpdating ? (
												<>
													<Loader2 className="h-4 w-4 animate-spin" />
													<span>Saving...</span>
												</>
											) : (
												<span>{details ? "Save Changes" : "Create Album"}</span>
											)}
										</Button>
									</div>
								</Form>
							)}
						</Formik>
					</div>
				</DialogContent>
			</Dialog>
		);
	}
);
ModalGalleryCategory.displayName = "ModalGalleryCategory";

/* =========================================================================
   2. PHOTO UPLOADER MODAL (DRAG & DROP + MULTI-PREVIEW)
   ========================================================================= */
export const ModalGalleryImageUpload: React.FC<IProps> = memo(
	({ open, closed, details }) => {
		const [imagePreviews, setImagePreviews] = useState<string[]>([]);
		const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
		const [isDragging, setIsDragging] = useState(false);
		const [uploadImage, { isLoading }] = useUploadImageMutation();

		// Cleanup previews on close
		useEffect(() => {
			if (!open) {
				setImagePreviews([]);
				setSelectedFiles([]);
			}
		}, [open]);

		const processFiles = (files: FileList | File[]) => {
			const validFiles: File[] = [];
			const newPreviews: string[] = [];

			Array.from(files).forEach((file) => {
				if (!file.type.startsWith("image/")) {
					toast.error(`${file.name} is not an image file`);
					return;
				}
				if (file.size > 12 * 1024 * 1024) {
					toast.error(`${file.name} exceeds the 12MB limit`);
					return;
				}
				validFiles.push(file);
				const previewUrl = URL.createObjectURL(file);
				newPreviews.push(previewUrl);
			});

			setSelectedFiles((prev) => [...prev, ...validFiles]);
			setImagePreviews((prev) => [...prev, ...newPreviews]);
		};

		const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
			if (e.target.files && e.target.files.length > 0) {
				processFiles(e.target.files);
			}
		};

		const handleDragOver = (e: React.DragEvent) => {
			e.preventDefault();
			setIsDragging(true);
		};

		const handleDragLeave = (e: React.DragEvent) => {
			e.preventDefault();
			setIsDragging(false);
		};

		const handleDrop = (e: React.DragEvent) => {
			e.preventDefault();
			setIsDragging(false);
			if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
				processFiles(e.dataTransfer.files);
			}
		};

		const removeFile = (index: number) => {
			URL.revokeObjectURL(imagePreviews[index]);
			setImagePreviews((prev) => prev.filter((_, i) => i !== index));
			setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
		};

		const handleSubmit = async (e: React.FormEvent) => {
			e.preventDefault();
			if (selectedFiles.length === 0) {
				toast.error("Please select at least one photo");
				return;
			}

			const formData = new FormData();
			selectedFiles.forEach((file) => {
				formData.append("images", file);
			});

			try {
				const res = await uploadImage({ id: details, formData }).unwrap();
				if (res?.success) {
					toast.success(res.message || `${selectedFiles.length} photo(s) uploaded!`);
					closed();
				}
			} catch (err: any) {
				toast.error(err?.data?.message || "Failed to upload photos");
			}
		};

		return (
			<Dialog open={open} onOpenChange={closed}>
				<DialogContent className="sm:max-w-xl p-0 overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl rounded-2xl bg-white dark:bg-slate-900">
					<DialogHeader className="px-6 py-5 border-b border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/60">
						<DialogTitle className="text-xl font-bold flex items-center gap-3 text-slate-900 dark:text-slate-100">
							<div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
								<UploadCloud className="h-5 w-5" />
							</div>
							<div>
								<span className="block">Upload Album Photos</span>
								<p className="text-xs font-normal text-slate-500 dark:text-slate-400 mt-0.5">
									Add high-resolution pictures to this album collection.
								</p>
							</div>
						</DialogTitle>
					</DialogHeader>

					<form onSubmit={handleSubmit} className="p-6 space-y-5">
						{/* Dropzone */}
						<div
							onDragOver={handleDragOver}
							onDragLeave={handleDragLeave}
							onDrop={handleDrop}
							className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all cursor-pointer flex flex-col items-center justify-center ${
								isDragging
									? "border-primary bg-primary/5 scale-[1.01]"
									: "border-slate-200 dark:border-slate-800 hover:border-primary/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/20"
							}`}
						>
							<input
								type="file"
								id="album-file-input"
								accept="image/*"
								multiple
								onChange={handleFileSelect}
								className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
							/>
							<div className="h-12 w-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-3">
								<UploadCloud className="h-6 w-6" />
							</div>
							<p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
								Click to select photos <span className="font-normal text-slate-500">or drag & drop</span>
							</p>
							<p className="text-xs text-slate-400 mt-1">
								Supports JPG, PNG, WEBP, GIF up to 12MB each.
							</p>
						</div>

						{/* Previews Grid */}
						{imagePreviews.length > 0 && (
							<div className="space-y-2">
								<div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
									<span>Selected Photos ({imagePreviews.length})</span>
									<button
										type="button"
										onClick={() => {
											setImagePreviews([]);
											setSelectedFiles([]);
										}}
										className="text-rose-500 hover:text-rose-600 font-normal"
									>
										Clear All
									</button>
								</div>
								<div className="grid grid-cols-4 sm:grid-cols-5 gap-2.5 max-h-56 overflow-y-auto p-1 border border-slate-100 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-950/50">
									{imagePreviews.map((src, index) => (
										<div
											key={index}
											className="relative aspect-square rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 group shadow-xs"
										>
											<img
												src={src}
												alt={`Preview ${index + 1}`}
												className="w-full h-full object-cover"
											/>
											<button
												type="button"
												title="Remove photo"
												onClick={() => removeFile(index)}
												className="absolute top-1 right-1 h-5 w-5 rounded-full bg-black/70 hover:bg-rose-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
											>
												<X className="h-3 w-3" />
											</button>
										</div>
									))}
								</div>
							</div>
						)}

						<div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
							<Button
								type="button"
								variant="outline"
								onClick={closed}
								className="rounded-xl px-4 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
							>
								Cancel
							</Button>
							<Button
								type="submit"
								disabled={isLoading || selectedFiles.length === 0}
								className="rounded-xl px-5 text-xs font-semibold bg-primary hover:bg-primary/95 text-white shadow-sm flex items-center gap-2 disabled:opacity-50"
							>
								{isLoading ? (
									<>
										<Loader2 className="h-4 w-4 animate-spin" />
										<span>Uploading {selectedFiles.length} photo(s)...</span>
									</>
								) : (
									<>
										<UploadCloud className="h-4 w-4" />
										<span>
											Upload {selectedFiles.length > 0 ? `(${selectedFiles.length})` : "Photos"}
										</span>
									</>
								)}
							</Button>
						</div>
					</form>
				</DialogContent>
			</Dialog>
		);
	}
);
ModalGalleryImageUpload.displayName = "ModalGalleryImageUpload";

/* =========================================================================
   3. ALBUM PHOTO GALLERY VIEWER & LIGHTBOX (MANAGE + EXPAND)
   ========================================================================= */
export const ModalGalleryImageView: React.FC<IProps> = memo(
	({ open, closed, details, onUploadMore }) => {
		const [loadingId, setLoadingId] = useState<string | null>(null);
		const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

		const { data, isLoading, refetch } = useGetImageByIdQuery(details?.id, {
			skip: !open || !details?.id,
		});

		const [deleteImage] = useDeleteImageMutation();

		useEffect(() => {
			if (open && details?.id) {
				refetch();
			}
		}, [open, details?.id, refetch]);

		const images = data?.data || [];

		const handleDelete = async (id: string, e: React.MouseEvent) => {
			e.stopPropagation();
			if (!window.confirm("Are you sure you want to delete this photo from the album?")) {
				return;
			}
			setLoadingId(id);
			try {
				const res = await deleteImage(id).unwrap();
				if (res?.success) {
					toast.success("Photo deleted successfully");
					refetch();
					if (activeLightboxIndex !== null) {
						setActiveLightboxIndex(null);
					}
				}
			} catch (err: any) {
				toast.error(err?.data?.message || "Failed to delete photo");
			} finally {
				setLoadingId(null);
			}
		};

		// Lightbox keyboard navigation
		const handleKeyDown = useCallback(
			(e: KeyboardEvent) => {
				if (activeLightboxIndex === null) return;
				if (e.key === "Escape") {
					setActiveLightboxIndex(null);
				} else if (e.key === "ArrowLeft") {
					setActiveLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : images.length - 1));
				} else if (e.key === "ArrowRight") {
					setActiveLightboxIndex((prev) => (prev !== null && prev < images.length - 1 ? prev + 1 : 0));
				}
			},
			[activeLightboxIndex, images.length]
		);

		useEffect(() => {
			window.addEventListener("keydown", handleKeyDown);
			return () => window.removeEventListener("keydown", handleKeyDown);
		}, [handleKeyDown]);

		return (
			<>
				<Dialog open={open} onOpenChange={closed}>
					<DialogContent className="sm:max-w-5xl w-full p-0 overflow-hidden border border-slate-200 dark:border-slate-800 shadow-2xl rounded-2xl bg-white dark:bg-slate-900 h-[88vh] flex flex-col">
						{/* Header */}
						<DialogHeader className="px-6 py-4 border-b border-slate-100 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/70 shrink-0 flex flex-row items-center justify-between gap-4">
							<div className="flex items-center gap-3 min-w-0">
								<div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold shrink-0">
									<FolderOpen className="h-5 w-5" />
								</div>
								<div className="min-w-0">
									<DialogTitle className="text-lg font-bold text-slate-900 dark:text-slate-100 truncate">
										{details?.name}
									</DialogTitle>
									<p className="text-xs text-slate-500 dark:text-slate-400">
										{images.length} {images.length === 1 ? "Photo" : "Photos"} in collection
									</p>
								</div>
							</div>

							<div className="flex items-center gap-2 pr-6">
								{onUploadMore && (
									<Button
										type="button"
										onClick={() => {
											closed();
											onUploadMore(details?.id);
										}}
										className="rounded-xl px-3.5 py-1.5 h-auto text-xs font-semibold bg-primary hover:bg-primary/95 text-white shadow-sm flex items-center gap-1.5"
									>
										<Plus className="h-3.5 w-3.5" />
										<span>Add Photos</span>
									</Button>
								)}
							</div>
						</DialogHeader>

						{/* Photo Grid Body */}
						<div className="flex-1 overflow-y-auto p-6 bg-slate-50/30 dark:bg-slate-950/30">
							{isLoading ? (
								<div className="flex h-full flex-col justify-center items-center gap-3 text-slate-400">
									<Loader2 className="h-8 w-8 animate-spin text-primary" />
									<p className="text-xs font-medium">Loading album photos...</p>
								</div>
							) : images.length === 0 ? (
								<div className="flex h-full flex-col items-center justify-center text-center p-8">
									<div className="h-16 w-16 rounded-2xl bg-slate-100 dark:bg-slate-800/80 flex items-center justify-center text-slate-400 mb-3 border border-dashed border-slate-300 dark:border-slate-700">
										<SearchX className="h-8 w-8 opacity-60" />
									</div>
									<h4 className="text-base font-bold text-slate-900 dark:text-slate-100">
										This album is empty
									</h4>
									<p className="text-xs text-slate-500 max-w-sm mt-1 mb-4">
										There are no photos uploaded to &ldquo;{details?.name}&rdquo; yet. Add memories from this event!
									</p>
									{onUploadMore && (
										<Button
											onClick={() => {
												closed();
												onUploadMore(details?.id);
											}}
											className="rounded-xl px-4 py-2 text-xs font-semibold bg-primary text-white shadow-sm flex items-center gap-2"
										>
											<UploadCloud className="h-4 w-4" />
											<span>Upload First Photos</span>
										</Button>
									)}
								</div>
							) : (
								<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3.5">
									{images.map((item: any, idx: number) => {
										const isDeleting = loadingId === item.id;
										return (
											<div
												key={item.id}
												onClick={() => setActiveLightboxIndex(idx)}
												className="group relative aspect-square rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-xs hover:shadow-md transition-all cursor-pointer"
											>
												<Image
													src={item.image}
													alt={`Photo ${idx + 1}`}
													fill
													sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 20vw"
													className="object-cover group-hover:scale-105 transition-transform duration-300"
												/>

												{/* Hover Overlay */}
												<div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2.5">
													<div className="flex justify-end">
														<span className="text-[10px] font-bold text-white/90 bg-black/40 backdrop-blur-xs px-2 py-0.5 rounded-full">
															#{idx + 1}
														</span>
													</div>

													<div className="flex items-center justify-between">
														<button
															type="button"
															title="Preview full photo"
															className="h-8 w-8 rounded-lg bg-white/20 hover:bg-white/40 text-white flex items-center justify-center backdrop-blur-xs transition-colors"
														>
															<Eye className="h-4 w-4" />
														</button>
														<button
															type="button"
															title="Delete photo"
															disabled={isDeleting}
															onClick={(e) => handleDelete(item.id, e)}
															className="h-8 w-8 rounded-lg bg-rose-600/90 hover:bg-rose-600 text-white flex items-center justify-center backdrop-blur-xs transition-colors shadow-sm disabled:opacity-50"
														>
															{isDeleting ? (
																<Loader2 className="h-4 w-4 animate-spin" />
															) : (
																<Trash2 className="h-4 w-4" />
															)}
														</button>
													</div>
												</div>
											</div>
										);
									})}
								</div>
							)}
						</div>
					</DialogContent>
				</Dialog>

				{/* =========================================================================
				    LIGHTBOX MODAL (EXPANDED PHOTO VIEW WITH NAV)
				   ========================================================================= */}
				{activeLightboxIndex !== null && images[activeLightboxIndex] && (
					<div
						className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
						onClick={() => setActiveLightboxIndex(null)}
					>
						{/* Top Bar */}
						<div
							className="flex items-center justify-between text-white z-10"
							onClick={(e) => e.stopPropagation()}
						>
							<div className="flex items-center gap-2 text-sm font-medium">
								<ImageIcon className="h-4 w-4 text-primary" />
								<span>
									Photo {activeLightboxIndex + 1} of {images.length}
								</span>
							</div>

							<div className="flex items-center gap-3">
								<button
									type="button"
									title="Delete this photo"
									onClick={(e) => handleDelete(images[activeLightboxIndex].id, e)}
									className="px-3 py-1.5 rounded-lg bg-rose-600/80 hover:bg-rose-600 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
								>
									<Trash2 className="h-3.5 w-3.5" />
									<span>Delete</span>
								</button>
								<button
									type="button"
									title="Close lightbox (Esc)"
									onClick={() => setActiveLightboxIndex(null)}
									className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors"
								>
									<X className="h-5 w-5" />
								</button>
							</div>
						</div>

						{/* Center Image with Next/Prev Controls */}
						<div
							className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
							onClick={(e) => e.stopPropagation()}
						>
							{images.length > 1 && (
								<button
									type="button"
									title="Previous photo (Arrow Left)"
									onClick={() =>
										setActiveLightboxIndex((prev) =>
											prev !== null && prev > 0 ? prev - 1 : images.length - 1
										)
									}
									className="absolute left-2 sm:left-4 z-20 h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs transition-colors border border-white/10"
								>
									<ChevronLeft className="h-6 w-6" />
								</button>
							)}

							<div className="relative max-w-4xl max-h-[75vh] w-full h-full flex items-center justify-center">
								<img
									src={images[activeLightboxIndex].image}
									alt={`Gallery item ${activeLightboxIndex + 1}`}
									className="max-w-full max-h-[75vh] object-contain rounded-lg shadow-2xl"
								/>
							</div>

							{images.length > 1 && (
								<button
									type="button"
									title="Next photo (Arrow Right)"
									onClick={() =>
										setActiveLightboxIndex((prev) =>
											prev !== null && prev < images.length - 1 ? prev + 1 : 0
										)
									}
									className="absolute right-2 sm:right-4 z-20 h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center backdrop-blur-xs transition-colors border border-white/10"
								>
									<ChevronRight className="h-6 w-6" />
								</button>
							)}
						</div>

						{/* Bottom Caption / Thumbnail Strip */}
						<div
							className="text-center text-xs text-white/60 z-10"
							onClick={(e) => e.stopPropagation()}
						>
							Use Left/Right arrow keys to navigate, Esc to close
						</div>
					</div>
				)}
			</>
		);
	}
);
ModalGalleryImageView.displayName = "ModalGalleryImageView";

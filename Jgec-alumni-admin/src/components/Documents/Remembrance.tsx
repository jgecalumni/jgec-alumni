"use client";

import React, { useState } from "react";
import { PlusIcon, HeartHandshake, Search, ArrowLeft, ArrowRight } from "lucide-react";
import { ModalDocumentsRemembrance } from "../Modals/ModalDocuments";
import {
	useDeleteRemembranceDocsMutation,
	useGetAllRemembranceDocsQuery,
} from "@/store/feature/document-feature";
import DocumentCard from "./DocumentCard";
import Loading from "@/app/loading";
import toast from "react-hot-toast";

const Remembrance = () => {
	const [openModal, setOpenModal] = useState(false);
	const [searchQuery, setSearchQuery] = useState("");
	const [page, setPage] = useState(1);
	const { data, isLoading, refetch } = useGetAllRemembranceDocsQuery({
		page,
		limit: 10,
		search: searchQuery,
	});
	const [deleteDoc, { isLoading: deleteLoading }] =
		useDeleteRemembranceDocsMutation();
	const [editDoc, setEditDoc] = useState<any>();

	if (isLoading) {
		return <Loading />;
	}

	const handleDelete = async (id: string) => {
		if (!window.confirm("Permanently delete this remembrance document?")) return;
		const res = await deleteDoc(id);
		if (res?.data?.success) {
			toast.success("Document deleted successfully");
			refetch();
		}
	};

	const docs = data?.response || [];
	const totalPages = data?.totalPages || 1;
	const totalCount = data?.totalCount ?? docs.length;

	return (
		<div className="w-full space-y-6">
			<div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
				<div className="flex items-center gap-3">
					<div className="h-10 w-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold">
						<HeartHandshake className="h-5 w-5" />
					</div>
					<div>
						<h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
							Remembrance Documents
						</h1>
						<p className="text-sm text-slate-500 dark:text-slate-400">
							Memorial tributes, obituary PDFs, and remembrance publications (stored in Cloudinary{" "}
							<code className="text-xs">remembrance/</code>).
						</p>
					</div>
				</div>

				<button
					onClick={() => {
						setEditDoc(null);
						setOpenModal(true);
					}}
					className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary/95 rounded-xl transition-all shadow-sm active:scale-95"
				>
					<PlusIcon className="h-4 w-4" />
					<span>Upload Remembrance PDF</span>
				</button>
			</div>

			<div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl shadow-sm overflow-hidden">
				<div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800/80 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-slate-50/50 dark:bg-slate-900/50">
					<div className="relative flex-1 max-w-md">
						<Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
						<input
							type="text"
							value={searchQuery}
							onChange={(e) => {
								setSearchQuery(e.target.value);
								setPage(1);
							}}
							placeholder="Search remembrance documents..."
							className="w-full pl-9 pr-4 py-2 text-sm bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-slate-900 dark:text-slate-100 placeholder:text-slate-400"
						/>
					</div>

					<div className="text-xs text-slate-500 dark:text-slate-400">
						Total Documents:{" "}
						<strong className="text-slate-900 dark:text-slate-100">{totalCount}</strong>
					</div>
				</div>

				<div className="p-4 sm:p-6">
					{docs.length > 0 ? (
						<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
							{docs.map((item: any) => (
								<DocumentCard
									key={item.id || item.title}
									item={item}
									onEdit={setEditDoc}
									onDelete={handleDelete}
									isDeleting={deleteLoading}
								/>
							))}
						</div>
					) : (
						<div className="py-16 text-center text-slate-500">
							<div className="flex flex-col items-center justify-center max-w-sm mx-auto">
								<div className="h-12 w-12 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-400 mb-3">
									<HeartHandshake className="h-6 w-6" />
								</div>
								<p className="font-semibold text-slate-900 dark:text-slate-100">
									No remembrance documents found
								</p>
								<p className="text-xs text-slate-500 mt-1">
									Upload memorial tributes or remembrance PDFs to display on the public page.
								</p>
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
							type="button"
							disabled={page <= 1}
							onClick={() => setPage(Math.max(1, page - 1))}
							className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
						>
							<ArrowLeft className="h-3.5 w-3.5" />
							<span>Prev</span>
						</button>
						<button
							type="button"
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

			{(openModal || !!editDoc) && (
				<ModalDocumentsRemembrance
					open={openModal || !!editDoc}
					closed={() => {
						setOpenModal(false);
						setEditDoc(null);
						refetch();
					}}
					data={editDoc}
				/>
			)}
		</div>
	);
};

export default Remembrance;

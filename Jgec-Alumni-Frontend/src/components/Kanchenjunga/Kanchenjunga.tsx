"use client";

import React from "react";
import SectionHeader from "../section-header";
import Image from "next/image";
import Link from "next/link";
import { Download, Eye, FileText, CheckCircle2 } from "lucide-react";
import { useGetAllKanchenungaDocsQuery } from "@/store/feature/document-feature";
import Loading from "@/app/Loader";

const BUILDING_FEATURES = [
	"One 1044 sq. ft. conference/ seminar hall.",
	"One 1044 sq. ft. development centre where each desk can be a work station as well.",
	"Around 300 sq. ft. discussion room for small meetings and discussions.",
	"Five/ six guest rooms for accommodation.",
	"One library & reading room.",
	"Two office room, etc in G+2 building.",
];

const Kanchenjunga = () => {
	const { data: docsData, isLoading: docsLoading } =
		useGetAllKanchenungaDocsQuery({});

	if (docsLoading) {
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
				highlightTitle="Kanchen"
				normalTitle="junga"
				description="A private land inside the college campus purchased by Alumni Association"
			/>

			{/* Band 1: Full-width Editorial Intro, About & History */}
			<section className="w-full bg-white border-b border-neutral-200 px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
				<div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
					<div className="lg:col-span-4 space-y-4">
						<h2 className="text-2xl sm:text-3xl font-extrabold text-primary tracking-[-0.02em] leading-snug">
							Jalpaiguri Government Engineering College Alumni Build Multipurpose
							&ldquo;Kanchenjunga&rdquo;
						</h2>
						<p className="text-base font-semibold text-neutral-700 leading-relaxed">
							A Hub for Learning, Collaboration, and Community.
						</p>
					</div>

					<div className="lg:col-span-4 space-y-3.5 lg:border-l lg:border-neutral-100 lg:pl-8">
						<h3 className="text-lg font-extrabold text-neutral-900 tracking-[-0.01em]">
							Kanchenjunga
						</h3>
						<div className="space-y-3 text-neutral-600 text-[15px] leading-relaxed max-w-[60ch]">
							<p>
								Kanchenjunga is the brainchild of our own Alumni - the Engineers of
								JGEC, who drive the Industry today. It is meant to facilitate
								students and act as a convention centre. A perfect venue to conduct
								conferences and seminars, meetings, interviews and group discussions
								or to house a start-up.
							</p>
							<p>
								Additionally, this Convention centre houses a Reading Corner - a
								state of the art library of fresh books of engineering with latest
								edition and many relevant journals.
							</p>
							<p>
								It also has a facility to lodge people who are associated with the
								facilitation of present students or their parents, Alumni or any
								company/institution representative who have arrived to
								train/interview our students.
							</p>
						</div>
					</div>

					<div className="lg:col-span-4 space-y-3.5 lg:border-l lg:border-neutral-100 lg:pl-8">
						<h3 className="text-lg font-extrabold text-neutral-900 tracking-[-0.01em]">
							Basic History
						</h3>
						<div className="space-y-3 text-neutral-600 text-[15px] leading-relaxed max-w-[60ch]">
							<p>
								Kanchenjunga is the brainchild of our own Alumni - the Engineers of
								JGEC, who drive the Industry today. It is meant to facilitate
								students and act as a convention centre. A perfect venue to conduct
								conferences and seminars, meetings, interviews and group discussions
								or to house a start-up.
							</p>
							<p>
								Additionally, this Convention centre houses a Reading Corner - a
								state of the art library of fresh books of engineering with latest
								edition and many relevant journals.
							</p>
							<p>
								It also has a facility to lodge people who are associated with the
								facilitation of present students or their parents, Alumni or any
								company/institution representative who have arrived to
								train/interview our students.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Band 2: Floor Plans */}
			<section className="w-full bg-[#edf1f4] border-b border-neutral-200 px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
				<div className="max-w-7xl mx-auto space-y-6">
				<h3 className="text-2xl font-extrabold text-neutral-900 tracking-[-0.02em]">
					Floor Plans
				</h3>
				<div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
					<figure className="bg-white rounded-2xl border border-neutral-200 p-5">
						<Image
							src="/assets/Kanchenjunga-floor-plan-1.png"
							alt="Kanchenjunga Floor Plan 1"
							height={600}
							width={800}
							className="w-full h-auto object-contain rounded-xl bg-neutral-50"
						/>
						<figcaption className="mt-3 text-xs font-semibold text-neutral-500 text-center">
							Floor Plan — Sheet 1
						</figcaption>
					</figure>
					<figure className="bg-white rounded-2xl border border-neutral-200 p-5">
						<Image
							src="/assets/Kanchenjunga-floor-plan-2.png"
							alt="Kanchenjunga Floor Plan 2"
							height={600}
							width={800}
							className="w-full h-auto object-contain rounded-xl bg-neutral-50"
						/>
						<figcaption className="mt-3 text-xs font-semibold text-neutral-500 text-center">
							Floor Plan — Sheet 2
						</figcaption>
					</figure>
				</div>
				</div>
			</section>

			{/* Band 3: Purpose of Kanchenjunga */}
			<section className="w-full bg-white border-b border-neutral-200 px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
				<div className="max-w-7xl mx-auto space-y-12">
				<h3 className="text-2xl font-extrabold text-neutral-900 tracking-[-0.02em]">
					Purpose of Kanchenjunga
				</h3>

				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
					<div className="lg:col-span-5 space-y-4 text-neutral-600 text-[15px] leading-relaxed max-w-[65ch] order-2 lg:order-1">
						<p>
							Kanchenjunga, a Knowledge &amp; Development center shall offer
							Management &amp; Technical Development programs, Seminars, Workshops
							for business houses both public &amp; private enterprises &amp; to
							other non-profit organizations.
						</p>
						<p>
							The Industry Achievers shall be invited to address &amp; interact
							with our students, as well.
						</p>
					</div>
					<div className="lg:col-span-7 order-1 lg:order-2">
						<Image
							src="/assets/kanchenjunga-pic-2.png"
							alt="Kanchenjunga Knowledge and Development Center"
							height={550}
							width={900}
							className="rounded-2xl w-full max-h-[420px] object-cover border border-neutral-200"
						/>
					</div>
				</div>

				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-10 border-t border-neutral-100">
					<div className="lg:col-span-7">
						<Image
							src="/assets/kanchenjunga-pic-1.png"
							alt="Kanchenjunga Alumni Transit House"
							height={550}
							width={900}
							className="rounded-2xl w-full max-h-[420px] object-cover border border-neutral-200"
						/>
					</div>
					<div className="lg:col-span-5 space-y-4 text-neutral-600 text-[15px] leading-relaxed max-w-[65ch]">
						<p>
							Kanchenjunga shall provide challenges to the loyal ex-students of
							JGEC to deliver lectures on their specialized subject on regular
							basis to the students of their Alma Mater.
						</p>
						<p>
							During the lean days of the year when no program, seminar, workshops
							are scheduled, specified rooms of Kanchenjunga shall be offered as
							Transit house to the ex-students during their holidays.
						</p>
					</div>
				</div>
				</div>
			</section>

			{/* Band 4: Promoters */}
			<section className="w-full bg-primary/10 border-b border-primary/20 px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
				<div className="max-w-7xl mx-auto space-y-6">
				<h3 className="text-2xl font-extrabold text-neutral-900 tracking-[-0.02em]">
					Promoters
				</h3>
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
					<div className="lg:col-span-4">
						<Image
							src="/assets/kanchenjunga-pic-3.png"
							alt="JGEC Alumni Promoters"
							height={350}
							width={500}
							className="rounded-2xl border border-white w-full h-64 object-cover"
						/>
					</div>
					<div className="lg:col-span-4 text-center px-4">
						<p className="font-extrabold text-xl lg:text-2xl text-primary leading-snug">
							ENGINEERING GRADUATES OF JGEC FROM 1966 – Recently Graduated Alumni
						</p>
					</div>
					<div className="lg:col-span-4">
						<Image
							src="/assets/kanchenjunga-pic-4.png"
							alt="JGEC Alumni Community"
							height={350}
							width={500}
							className="rounded-2xl border border-white w-full h-64 object-cover"
						/>
					</div>
				</div>
				</div>
			</section>

			{/* Band 5: Building Features & Documents */}
			<section className="w-full bg-[#edf1f4] px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
				<div className="max-w-7xl mx-auto space-y-12">
				<div className="space-y-6">
					<h3 className="text-2xl font-extrabold text-neutral-900 tracking-[-0.02em]">
						Building Features
					</h3>
					<ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-neutral-700 text-[15px] leading-relaxed">
						{BUILDING_FEATURES.map((feature, i) => (
							<li
								key={i}
								className="flex gap-3 items-start p-4 rounded-2xl bg-white border border-neutral-200"
							>
								<CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
								<span>{feature}</span>
							</li>
						))}
					</ul>
				</div>

				{docs.length > 0 && (
					<div className="space-y-6 pt-8 border-t border-neutral-200">
						<h3 className="text-2xl font-extrabold text-neutral-900 tracking-[-0.02em]">
							Documents{" "}
							<span className="text-base font-medium text-neutral-500 tabular-nums">
								({docs.length})
							</span>
						</h3>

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
											onClick={() => handleDownload(item.link, `${item.title}.pdf`)}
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
				)}
				</div>
			</section>
		</div>
	);
};

export default Kanchenjunga;

"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, X, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";
import { Drawer, DrawerContent } from "./ui/drawer";
import { useAuth } from "@/store/AuthContext";

const Links = [
	{ name: "Home", link: "/" },
	{ name: "Vision & Mission", link: "/vision-mission" },
	{ name: "Kanchenjunga", link: "/kanchenjunga" },
	{ name: "Sathe Achi", link: "https://satheachi.org/site/index" },
	{ name: "Scholarships", link: "/scholarships" },
];

const moreLinks = [
	{ name: "Giving Back", link: "/giving-back" },
	{ name: "Rooms", link: "/rooms" },
	{ name: "Take a trip", link: "/take-a-trip" },
	{ name: "Upcoming Events", link: "/upcoming-events" },
	{ name: "AGM MOM", link: "/agm-mom" },
	{ name: "Remembrance", link: "/remembrance" },
	{ name: "Bulletins", link: "/alumni-bulleins" },
];

const Navbar = () => {
	const [open, setOpen] = useState(false);
	const [openNav, setOpenNav] = useState(false);
	const pathname = usePathname();
	const { token, handleLogout, user } = useAuth();
	const dropdownRef = useRef<HTMLDivElement>(null);

	// Close More dropdown on outside click or Escape
	useEffect(() => {
		if (!open) return;
		const onPointerDown = (e: MouseEvent) => {
			if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
				setOpen(false);
			}
		};
		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") setOpen(false);
		};
		document.addEventListener("mousedown", onPointerDown);
		document.addEventListener("keydown", onKeyDown);
		return () => {
			document.removeEventListener("mousedown", onPointerDown);
			document.removeEventListener("keydown", onKeyDown);
		};
	}, [open]);

	const isMoreActive = moreLinks.some((item) => pathname === item.link);

	return (
		<>
			<nav className="h-[4.75rem] w-full z-50 lg:top-12 top-0 bg-white/95 backdrop-blur-md fixed border-b border-neutral-100 px-3 md:px-8 transition-colors">
				<div className="w-full h-full max-w-screen-2xl mx-auto flex items-center justify-between gap-4">
					<Link
						href="/"
						className="flex items-center w-fit gap-3 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
					>
						<Image
							src="/Logo.webp"
							height={64}
							width={64}
							alt="JGEC Alumni Association Logo"
							className="w-11 h-11 md:w-13 md:h-13 object-contain"
						/>
						<div className="flex flex-col max-w-[200px] sm:max-w-none">
							<span className="text-neutral-900 font-extrabold text-[13px] lg:text-[17px] leading-tight tracking-[-0.02em]">
								The JGEC Alumni Association
							</span>
							<span className="text-neutral-500 text-[9px] lg:text-[11px] font-semibold tracking-wider uppercase mt-0.5 hidden sm:block">
								Jalpaiguri Government Engineering College
							</span>
						</div>
					</Link>

					<button
						type="button"
						onClick={() => setOpenNav((prev) => !prev)}
						aria-label="Open navigation menu"
						aria-expanded={openNav}
						className="lg:hidden p-2 text-neutral-700 hover:bg-neutral-100 rounded-xl border border-neutral-200 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
					>
						<Menu className="w-5 h-5" />
					</button>

					<div className="lg:flex hidden h-full lg:text-[13px] xl:text-[14px] items-center gap-1 xl:gap-2 font-semibold w-auto">
						{Links.map((link) => {
							const isActive = pathname === link.link;
							return (
								<Link
									key={link.name}
									href={link.link}
									className={`flex items-center px-3.5 py-2 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
										isActive
											? "text-primary bg-primary/10 border border-primary/20"
											: "text-neutral-600 hover:text-primary hover:bg-neutral-50 border border-transparent"
									}`}
								>
									{link.name}
								</Link>
							);
						})}

						{/* More dropdown */}
						<div className="relative" ref={dropdownRef}>
							<button
								type="button"
								onClick={() => setOpen((prev) => !prev)}
								aria-expanded={open}
								aria-haspopup="menu"
								className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
									isMoreActive || open
										? "text-primary bg-primary/10 border border-primary/20"
										: "text-neutral-600 hover:text-primary hover:bg-neutral-50 border border-transparent"
								}`}
							>
								<span>More</span>
								<ChevronDown
									className={`w-4 h-4 transition-transform duration-200 ${
										open ? "rotate-180" : "rotate-0"
									}`}
								/>
							</button>

							<div
								role="menu"
								className={`absolute top-full right-0 mt-2.5 w-56 bg-white border border-neutral-100 rounded-2xl shadow-xl transition-all duration-200 origin-top-right ${
									open
										? "opacity-100 scale-100 pointer-events-auto"
										: "opacity-0 scale-95 pointer-events-none"
								}`}
							>
								<div className="flex flex-col p-1.5 gap-0.5">
									{moreLinks.map((item) => {
										const isActive = pathname === item.link;
										return (
											<Link
												key={item.name}
												href={item.link}
												role="menuitem"
												onClick={() => setOpen(false)}
												className={`px-3.5 py-2.5 rounded-xl text-[13px] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
													isActive
														? "bg-primary/10 text-primary font-bold"
														: "text-neutral-600 hover:bg-neutral-50 hover:text-primary font-medium"
												}`}
											>
												{item.name}
											</Link>
										);
									})}
								</div>
							</div>
						</div>
					</div>
				</div>
			</nav>

			<Drawer open={openNav} onClose={() => setOpenNav(false)} direction="left">
				<DrawerContent className="overflow-hidden block lg:hidden bg-white">
					<div className="w-full h-full py-5 overflow-y-auto flex flex-col items-center relative">
						<button
							type="button"
							onClick={() => setOpenNav(false)}
							aria-label="Close navigation menu"
							className="absolute top-3 right-3 p-2 bg-neutral-100 hover:bg-neutral-200 rounded-full transition-colors text-neutral-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
						>
							<X className="w-4 h-4" />
						</button>

						<div className="flex flex-col justify-center items-center mt-2">
							<Image
								height={120}
								width={120}
								src="/Logo.webp"
								alt="JGEC Alumni Association Logo"
								className="w-20 h-20 object-contain"
							/>
							<div className="flex items-center w-full flex-col text-center px-4 mt-2">
								<span className="text-neutral-900 font-extrabold text-[17px] leading-tight mb-1">
									The JGEC Alumni Association
								</span>
								<span className="text-[11px] font-semibold text-neutral-500 uppercase tracking-wider">
									Jalpaiguri Government Engineering College
								</span>
							</div>
						</div>

						<div className="flex items-center mt-5 gap-3">
							{!!token ? (
								<>
									<Link
										href={`/profile/${user?.userId}`}
										onClick={() => setOpenNav(false)}
										className="rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
									>
										<Image
											src={user?.userPhoto || "/Logo.webp"}
											width={40}
											height={40}
											className="rounded-full border border-neutral-200 object-cover"
											alt="Member profile"
										/>
									</Link>
									<Button
										onClick={() => {
											handleLogout();
											setOpenNav(false);
										}}
										className="bg-red-50 text-red-600 hover:bg-red-100 px-5 font-semibold rounded-full"
									>
										Logout
									</Button>
								</>
							) : (
								<>
									<Link href="/login">
										<Button
											variant="outline"
											className="rounded-full font-semibold px-6 border-neutral-200 text-neutral-800"
											onClick={() => setOpenNav(false)}
										>
											Login
										</Button>
									</Link>
									<Link href="/register">
										<Button
											className="bg-primary hover:bg-primary/90 text-white rounded-full font-semibold px-6"
											onClick={() => setOpenNav(false)}
										>
											Sign Up
										</Button>
									</Link>
								</>
							)}
						</div>

						<Link
							href="https://jgec.ac.in/"
							target="_blank"
							rel="noopener noreferrer"
							onClick={() => setOpenNav(false)}
							className="mt-3 w-full px-6"
						>
							<Button
								variant="outline"
								className="w-full border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-800 rounded-full font-semibold gap-2"
							>
								<span>Visit College Website</span>
								<ExternalLink className="w-3.5 h-3.5" />
							</Button>
						</Link>

						<hr className="mt-5 border-t border-neutral-100 w-full" />

						<div className="flex flex-col w-full p-4 gap-1">
							{[...Links, ...moreLinks].map((link) => {
								const isActive = pathname === link.link;
								return (
									<Link
										key={link.name}
										href={link.link}
										onClick={() => setOpenNav(false)}
										className={`flex items-center px-4 py-3 rounded-xl text-[14px] font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
											isActive
												? "bg-primary/10 text-primary"
												: "text-neutral-600 hover:bg-neutral-50 hover:text-primary"
										}`}
									>
										{link.name}
									</Link>
								);
							})}
						</div>
					</div>
				</DrawerContent>
			</Drawer>
		</>
	);
};

export default Navbar;

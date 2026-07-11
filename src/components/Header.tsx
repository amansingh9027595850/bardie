"use client";

import { NAV_ITEMS as navItems } from "@/lib/data";
import { Link, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const Header = () => {
	const [isScrolled, setIsScrolled] = useState(false);
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const routerState = useRouterState();
	const currentPath = routerState.location.pathname;

	useEffect(() => {
		const handleScroll = () => {
			setIsScrolled(window.scrollY > 50);
		};

		handleScroll();

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	useEffect(() => {
		setIsMenuOpen(false);
	}, [currentPath]);

	return (
		<header
			className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
				isScrolled ? "bg-white shadow-sm" : "bg-transparent"
			}`}
		>
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className={`flex justify-between items-center transition-all duration-300 ${
					isScrolled ? "h-24" : "h-28 md:h-32"
				}`}>
					<Link to="/" className="flex items-center space-x-3">
						<img
							src={isScrolled ? "/images/logo-main.webp" : "/images/logo.webp"}
							alt="PRIARA school Of beauty and salon"
							className={`w-auto object-contain transition-all duration-300 ${
								isScrolled ? "h-20" : "h-24 md:h-28"
							}`}
						/>
						<div className="flex flex-col">
							<span
								className={`text-xl md:text-2xl font-serif font-semibold transition-colors leading-tight ${
									isScrolled ? "text-gray-800" : "text-white"
								}`}
							>
								PRIARA SCHOOL
							</span>
							<span
								className={`text-[10px] md:text-xs font-sans tracking-wider uppercase transition-colors leading-none ${
									isScrolled ? "text-gray-600" : "text-white/80"
								}`}
							>
								OF BEAUTY AND SALON
							</span>
						</div>
					</Link>

					<nav className="hidden lg:flex items-center space-x-12">
						{navItems.map((item) => (
							<Link
								key={item.path}
								to={item.path}
								className={`text-sm font-semibold tracking-wide transition-all duration-300 relative ${
									currentPath === item.path
										? isScrolled
											? "text-barbie-text"
											: "text-barbie-soft"
										: isScrolled
											? "text-gray-800 hover:text-barbie-text"
											: "text-white hover:text-barbie-soft"
								}`}
							>
								{item.label}
								{currentPath === item.path && (
									<motion.div
										className="absolute -bottom-1 left-0 right-0 h-0.5 bg-barbie-text"
										layoutId="header-underline"
									/>
								)}
							</Link>
						))}
					</nav>

					<div className="hidden lg:flex items-center space-x-4">
						<motion.button
							type="button"
							className={`border-2 px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
								isScrolled
									? "border-barbie-text text-barbie-text hover:bg-barbie-text hover:text-white"
									: "border-white text-white hover:bg-white hover:text-barbie-text"
							}`}
							whileHover={{ scale: 1.05 }}
							whileTap={{ scale: 0.95 }}
						>
							Book Now
						</motion.button>
					</div>

					<button
						type="button"
						onClick={() => setIsMenuOpen(!isMenuOpen)}
						className={`lg:hidden p-2 transition-colors ${isScrolled ? "text-gray-800" : "text-white"}`}
						aria-label="Toggle menu"
					>
						<AnimatePresence mode="wait">
							<motion.div
								key={isMenuOpen ? "close" : "menu"}
								initial={{ rotate: 0, opacity: 0 }}
								animate={{ rotate: 0, opacity: 1 }}
								exit={{ rotate: 90, opacity: 0 }}
								transition={{ duration: 0.2 }}
							>
								{isMenuOpen ? (
									<X className="h-6 w-6" />
								) : (
									<Menu className="h-6 w-6" />
								)}
							</motion.div>
						</AnimatePresence>
					</button>
				</div>

				<AnimatePresence>
					{isMenuOpen && (
						<motion.div
							className="lg:hidden bg-white/95 backdrop-blur-sm shadow-lg border-t border-gray-200"
							initial={{ height: 0, opacity: 0 }}
							animate={{ height: "auto", opacity: 1 }}
							exit={{ height: 0, opacity: 0 }}
							transition={{ duration: 0.3, ease: "easeInOut" }}
						>
							<div className="py-6 space-y-4 px-4">
								{navItems.map((item, index) => (
									<motion.div
										key={item.path}
										initial={{ opacity: 0, x: -20 }}
										animate={{ opacity: 1, x: 0 }}
										transition={{ delay: index * 0.1 }}
									>
										<Link
											to={item.path}
											onClick={() => setIsMenuOpen(false)}
											className={`block text-base font-medium py-2 transition-colors ${
												currentPath === item.path
													? "text-barbie-text"
													: "text-gray-800 hover:text-barbie-text"
											}`}
										>
											{item.label}
										</Link>
									</motion.div>
								))}
								<motion.div
									initial={{ opacity: 0, y: 20 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ delay: navItems.length * 0.1 }}
								>
									<button
										type="button"
										className="bg-barbie-text text-white w-full px-6 py-3 rounded-full text-sm font-medium mt-6 hover:bg-barbie-bg transition-colors"
										onClick={() => setIsMenuOpen(false)}
									>
										Book Appointment
									</button>
								</motion.div>
							</div>
						</motion.div>
					)}
				</AnimatePresence>
			</div>
		</header>
	);
};

export default Header;

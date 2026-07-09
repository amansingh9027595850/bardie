"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

import { SOCIAL_WIDGET_ITEMS as socialItems } from "@/lib/data";

export function FloatingSocialWidget() {
	return (
		<>
			<motion.div
				className="fixed z-50 bottom-4 right-4 flex gap-3 sm:top-1/2 sm:-translate-y-1/2 sm:flex-col sm:right-4"
				initial={{ opacity: 0, x: 100 }}
				animate={{ opacity: 1, x: 0 }}
				transition={{ duration: 0.6, delay: 1 }}
			>
				<div className="flex sm:flex-col gap-2">
					{socialItems.map((item, index) => (
						<motion.a
							key={item.name}
							href={item.href}
							target={item.name !== "Call Now" ? "_blank" : undefined}
							rel={item.name !== "Call Now" ? "noopener noreferrer" : undefined}
							className={`w-10 h-10 sm:w-12 sm:h-12 ${item.bgColor} rounded-full sm:rounded-xl 
                          flex items-center justify-center text-white transition-all duration-300 
                          ${item.hoverScale} shadow-md sm:shadow-lg hover:shadow-xl group relative overflow-hidden`}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ duration: 0.4, delay: 1.2 + index * 0.1 }}
							whileHover={{ y: -2 }}
						>
							<item.icon className="w-5 h-5 relative z-10" />
							<div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
							<div className="hidden sm:block absolute right-full mr-3 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
								{item.name}
							</div>
						</motion.a>
					))}
				</div>
			</motion.div>

			<ScrollToTopButton />
		</>
	);
}

function ScrollToTopButton() {
	const [showScrollTop, setShowScrollTop] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
			setShowScrollTop(window.scrollY > 400);
		};

		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const scrollToTop = () => {
		window.scrollTo({
			top: 0,
			behavior: "smooth",
		});
	};

	return (
		<AnimatePresence>
			{showScrollTop && (
				<motion.button
					type="button"
					onClick={scrollToTop}
					className="fixed bottom-4 left-4 sm:left-auto sm:right-4 z-50 w-12 h-12 bg-pink-500 hover:bg-pink-600 text-white 
                     rounded-full sm:rounded-xl flex items-center justify-center shadow-lg 
                     hover:shadow-xl transition-all duration-300 hover:scale-110"
					initial={{ opacity: 0, scale: 0 }}
					animate={{ opacity: 1, scale: 1 }}
					exit={{ opacity: 0, scale: 0 }}
					whileHover={{ y: -2 }}
					whileTap={{ scale: 0.95 }}
				>
					<ChevronUp className="w-5 h-5" />
				</motion.button>
			)}
		</AnimatePresence>
	);
}

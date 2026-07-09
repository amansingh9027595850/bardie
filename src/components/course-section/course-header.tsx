"use client";
import { motion } from "framer-motion";
import { fadeInVariants } from "./animations";

import { COURSE_HEADER_CONFIG as HEADER_CONFIG } from "@/lib/data";

interface CourseHeaderProps {
	variant: "homepage" | "full";
	isInView: boolean;
}

export function CourseHeader({ variant, isInView }: CourseHeaderProps) {
	const isHomepage = variant === "homepage";
	const config = isHomepage ? HEADER_CONFIG.homepage : HEADER_CONFIG.full;

	return (
		<motion.div
			className="text-center mb-16"
			variants={fadeInVariants}
			initial="hidden"
			animate={isInView ? "visible" : "hidden"}
		>
			{/* Badge */}
			<motion.div
				className={`inline-flex items-center backdrop-blur-sm rounded-full px-8 py-4 border mb-8 ${
					isHomepage
						? "bg-barbie-bg/20 border-barbie-soft/30"
						: "bg-white/80 border-barbie-soft/20 shadow-lg"
				}`}
				initial={{ opacity: 0, y: 20 }}
				animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
				transition={{ duration: 0.6 }}
			>
				<span
					className={`font-bold text-sm uppercase tracking-wider ${isHomepage ? "text-white" : "text-barbie-text"}`}
				>
					{config.badge}
				</span>
			</motion.div>

			{/* Title */}
			<motion.h2
				className={`text-5xl md:text-6xl lg:text-7xl font-luxury mb-6 leading-tight ${
					isHomepage ? "text-white" : "text-charcoal"
				}`}
				initial={{ opacity: 0, y: 30 }}
				animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
				transition={{ duration: 0.8, delay: 0.2 }}
			>
				{config.title}
				<span
					className={`block italic ${isHomepage ? "text-barbie-soft" : "text-barbie-text"}`}
				>
					{config.titleHighlight}
				</span>
			</motion.h2>

			{/* Subtitle */}
			<motion.p
				className={`text-xl max-w-3xl mx-auto leading-relaxed ${isHomepage ? "text-white/80" : "text-warm-gray"}`}
				initial={{ opacity: 0, y: 20 }}
				animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
				transition={{ duration: 0.8, delay: 0.4 }}
			>
				{config.subtitle}
			</motion.p>
		</motion.div>
	);
}

"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import type React from "react";
import { useRef } from "react";

interface ParallaxHeroProps {
	title: string;
	subtitle: string;
	description: string;
	backgroundImage: string;
	badge?: string;
	children?: React.ReactNode;
	hideDescriptionOnMobile?: boolean;
	hideChildrenOnMobile?: boolean;
	imageClassName?: string;
}

export function ParallaxHero({
	title,
	subtitle,
	description,
	backgroundImage,
	badge,
	imageClassName,
	children,
	hideDescriptionOnMobile = true,
	hideChildrenOnMobile = true,
}: ParallaxHeroProps) {
	const containerRef = useRef<HTMLDivElement>(null);
	const { scrollYProgress } = useScroll({
		target: containerRef,
		offset: ["start start", "end start"],
	});

	const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
	const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 0.8, 0.4]);

	return (
		<section
			ref={containerRef}
			className="relative h-[35vh] sm:h-[45vh] md:h-[55vh] lg:h-[60vh] min-h-[200px] overflow-hidden pt-24 sm:pt-20"
		>
			<motion.div
				className="absolute inset-0 will-change-transform"
				style={{ y }}
			>
				<div className="absolute inset-0 scale-110">
					<img
						src={backgroundImage || "/placeholder.svg"}
						alt={title}
						className={imageClassName ?? "w-full h-full object-cover"}
					/>
					<div className="absolute inset-0 bg-black/40" />
				</div>
			</motion.div>

			<motion.div
				className="relative z-10 h-full flex items-center"
				style={{ opacity }}
			>
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
					<div className="max-w-4xl">
						{badge && (
							<motion.div
								className="inline-flex items-center space-x-2 text-barbie-soft text-sm font-medium tracking-widest uppercase mb-4"
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.2, duration: 0.8 }}
							>
								<div className="w-8 h-px bg-barbie-soft" />
								<span>{badge}</span>
								<div className="w-8 h-px bg-barbie-soft" />
							</motion.div>
						)}

						<motion.h1
							className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-serif leading-tight mb-4 text-white"
							initial={{ opacity: 0, y: 30 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.3, duration: 0.8 }}
						>
							<span className="block">{title}</span>
							<span className="block text-barbie-soft italic font-bold">
								{subtitle}
							</span>
						</motion.h1>

						<motion.p
							className={`text-base md:text-lg text-white/90 mb-6 max-w-2xl leading-relaxed ${
								hideDescriptionOnMobile ? "hidden sm:block" : ""
							}`}
							initial={{ opacity: 0, y: 20 }}
							animate={{ opacity: 1, y: 0 }}
							transition={{ delay: 0.4, duration: 0.8 }}
						>
							{description}
						</motion.p>

						{children && (
							<motion.div
								className={hideChildrenOnMobile ? "hidden sm:block" : ""}
								initial={{ opacity: 0, y: 20 }}
								animate={{ opacity: 1, y: 0 }}
								transition={{ delay: 0.5, duration: 0.8 }}
							>
								{children}
							</motion.div>
						)}
					</div>
				</div>
			</motion.div>
		</section>
	);
}

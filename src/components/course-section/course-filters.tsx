"use client";

import { motion } from "framer-motion";
import { Filter } from "lucide-react";
import type { Filter as FilterType } from "./types";

interface CourseFiltersProps {
	filters: FilterType[];
	activeFilter: string;
	onFilterChange: (filterId: string) => void;
	isInView: boolean;
	variant: "homepage" | "full";
}

export function CourseFilters({
	filters,
	activeFilter,
	onFilterChange,
	isInView,
	variant,
}: CourseFiltersProps) {
	const isHomepage = variant === "homepage";

	return (
		<motion.div
			className="mb-16"
			initial={{ opacity: 0, y: 30 }}
			animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
			transition={{ duration: 0.8, delay: 1.4 }}
		>
			<div className="flex items-center justify-center mb-8">
				<Filter
					className={`w-5 h-5 mr-3 ${isHomepage ? "text-barbie-accent" : "text-barbie-accent"}`}
				/>
				<h3
					className={`text-lg font-bold ${isHomepage ? "text-white" : "text-charcoal"}`}
				>
					Choose Your Beauty Journey
				</h3>
			</div>

			<div className="flex flex-wrap justify-center gap-4">
				{filters.map((filter) => (
					<motion.button
						key={filter.id}
						onClick={() => onFilterChange(filter.id)}
						className={`flex items-center space-x-2 px-6 py-3 rounded-full text-sm font-bold transition-all duration-300 ${
							activeFilter === filter.id
								? "bg-barbie-bg text-white shadow-lg"
								: isHomepage
									? "bg-white/10 text-white/80 hover:bg-white/20 hover:text-white"
									: "bg-white/80 text-warm-gray hover:bg-barbie-cream hover:text-barbie-text shadow-md hover:scale-105"
						}`}
						whileHover={{ scale: 1.05, y: -2 }}
						whileTap={{ scale: 0.95 }}
					>
						<filter.icon className="w-4 h-4" />
						<span>{filter.label}</span>
					</motion.button>
				))}
			</div>
		</motion.div>
	);
}

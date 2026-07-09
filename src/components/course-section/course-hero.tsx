"use client";

import { motion } from "framer-motion";
import { ArrowRight, BookOpen } from "lucide-react";
import { ParallaxHero } from "../parallex-hero";

export function CoursesHero() {
	return (
		<ParallaxHero
			title="Master the Art of"
			subtitle="Beauty Excellence"
			description="Transform your passion into expertise with our comprehensive beauty courses designed for the modern woman. Learn from industry experts and build your dream career."
			backgroundImage="/images/courses/banner-course.jpg?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
			badge="Professional Training"
		>
			<div className="flex flex-wrap gap-3">
				<motion.button
					type="button"
					className="bg-barbie-bg hover:bg-barbie-text text-white px-6 py-2.5 rounded-full font-semibold transition-all duration-300 flex items-center space-x-2 group text-sm"
					whileHover={{ scale: 1.05, y: -2 }}
					whileTap={{ scale: 0.95 }}
				>
					<BookOpen className="h-4 w-4" />
					<span>Enroll Now</span>
					<ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
				</motion.button>
			</div>
		</ParallaxHero>
	);
}

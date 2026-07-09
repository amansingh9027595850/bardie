"use client";

import { motion } from "framer-motion";
import {
	ArrowRight,
	Award,
	BookOpen,
	CheckCircle,
	Clock,
	Star,
} from "lucide-react";
import { slideVariants } from "./animations";
import type { Course } from "./types";

interface CourseCardProps {
	course: Course;
	index: number;
	variant: "homepage" | "full";
	whatsappNumber?: string;
	inquiryMessage?: string;
	ctaLabel?: string;
}

export function CourseCard({
	course,
	index,
	variant,
	whatsappNumber,
	inquiryMessage,
	ctaLabel = "Inquire Now",
}: CourseCardProps) {
	const isHomepage = variant === "homepage";

	const number = course.whatsappNumber || whatsappNumber;
	const message =
		course.inquiryMessage ||
		inquiryMessage ||
		`Good day. I came across the "${course.title}" course and would like to know more about it. Could you please provide details regarding the curriculum, schedule, pricing, and enrollment process? Thank you.`;

	const whatsappUrl = number
		? `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`
		: "#";

	return (
		<motion.div
			variants={slideVariants}
			className={`flex flex-col lg:flex-row items-center gap-8 ${
				index % 2 === 1 ? "lg:flex-row-reverse" : ""
			}`}
		>
			{/* Image Section */}
			<motion.div
				className="lg:w-1/2 relative group"
				whileHover={{ scale: 1.02 }}
				transition={{ duration: 0.3 }}
			>
				<div className="relative overflow-hidden rounded-3xl shadow-2xl">
					<img
						src={course.image || "/placeholder.svg"}
						alt={course.title}
						className="w-full h-80 lg:h-96 object-cover transition-transform duration-700 group-hover:scale-110"
					/>
					<div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-all duration-300" />

					{/* Floating Icon */}
					<motion.div
						className="absolute top-6 left-6 bg-white/90 backdrop-blur-sm rounded-full p-4 shadow-lg"
						whileHover={{ scale: 1.1, rotate: 5 }}
					>
						<course.icon className="w-8 h-8 text-barbie-text" />
					</motion.div>

					{/* Badges */}
					<div className="absolute top-6 right-6 flex flex-col space-y-2">
						{course.popular && (
							<div className="bg-barbie-bg text-white px-3 py-1 rounded-full text-xs font-bold">
								Most Loved
							</div>
						)}
						{course.featured && (
							<div className="bg-accent-gold text-white px-3 py-1 rounded-full text-xs font-bold">
								Featured
							</div>
						)}
					</div>

					{/* Rating */}
					<div className="absolute bottom-6 right-6 flex items-center space-x-1 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full">
						<Star className="w-4 h-4 text-accent-gold fill-current" />
						<span className="text-charcoal font-bold text-sm">
							{course.rating}
						</span>
					</div>
				</div>
			</motion.div>

			{/* Content Section */}
			<motion.div
				className="lg:w-1/2 space-y-6"
				initial={{ opacity: 0, x: index % 2 === 0 ? 50 : -50 }}
				animate={{ opacity: 1, x: 0 }}
				transition={{ duration: 0.8, delay: 0.2 }}
			>
				{/* Level Badge */}
				<div
					className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-bold ${
						isHomepage
							? "bg-barbie-soft/20 text-barbie-soft"
							: "bg-barbie-soft/20 text-barbie-text"
					}`}
				>
					<Award className="w-4 h-4" />
					<span>{course.level}</span>
				</div>

				<h3
					className={`text-3xl lg:text-4xl font-bold leading-tight ${isHomepage ? "text-white" : "text-charcoal"}`}
				>
					{course.title}
				</h3>

				<p
					className={`text-lg leading-relaxed ${isHomepage ? "text-white/80" : "text-warm-gray"}`}
				>
					{course.description}
				</p>

				{/* Duration */}
				<div
					className={`flex items-center space-x-2 ${isHomepage ? "text-barbie-soft" : "text-barbie-accent"}`}
				>
					<Clock className="w-5 h-5" />
					<span className="font-medium">{course.duration}</span>
				</div>

				{/* Course Highlights */}
				<div className="space-y-3">
					<h4
						className={`font-bold flex items-center space-x-2 ${isHomepage ? "text-white" : "text-charcoal"}`}
					>
						<CheckCircle className="w-5 h-5 text-barbie-accent" />
						<span>What You'll Master:</span>
					</h4>
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
						{course.includes.slice(0, 4).map((item, idx) => (
							<div
								key={idx}
								className={`flex items-center space-x-2 ${isHomepage ? "text-white/80" : "text-warm-gray"}`}
							>
								<div className="w-2 h-2 bg-barbie-accent rounded-full" />
								<span className="text-sm">{item}</span>
							</div>
						))}
					</div>
				</div>

				{/* CTA Button - WhatsApp Redirect */}
				<motion.a
					href={whatsappUrl}
					target="_blank"
					rel="noopener noreferrer"
					className="inline-flex items-center justify-center space-x-3 bg-barbie-bg text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-barbie-text transition-all duration-300 shadow-lg"
					whileHover={{ scale: 1.05, y: -2 }}
					whileTap={{ scale: 0.95 }}
				>
					<BookOpen className="w-5 h-5 shrink-0" />
					<span className="whitespace-nowrap">{ctaLabel}</span>
					<ArrowRight className="w-5 h-5 shrink-0" />
				</motion.a>
			</motion.div>
		</motion.div>
	);
}
